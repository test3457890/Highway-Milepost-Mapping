import { sources, jurisdictions } from './data.js';
import { stateRegistry, federalSource, preferredFederalSource, dedicatedFederalStates } from './national.js';
import { agencyRoadSource } from './agency-roads.js';
import { referenceSource, communityJurisdictions } from './point-adapters.js';

const RESEARCH_NOTICE = 'Research preview only. Not for driving, operational navigation, emergency dispatch, or regulatory compliance.';

function classifyAgencyType(source) {
  if (!source) return 'none';
  if (source.community) return 'community-milestone';
  const kind = String(source.kind || '').toLowerCase();
  if (kind.includes('sign inventory') || kind.includes('physical reference post')) {
    return 'physical-or-reference-post';
  }
  return 'agency-reference-point';
}

function extractDatasetDate(source) {
  if (!source) return null;
  if (typeof source.metadataReviewed === 'string' && source.metadataReviewed.trim()) {
    return { metadataReviewed: source.metadataReviewed.trim(), datasetYear: matchYear(source.kind) };
  }
  return { metadataReviewed: null, datasetYear: matchYear(source.kind) };
}

function matchYear(text) {
  const m = String(text || '').match(/\b(19|20)\d{2}\b/);
  return m ? Number(m[0]) : null;
}

export function compareJurisdictionSources(stateCode) {
  const entry = jurisdictions.find(([code]) => code === stateCode);
  const reg = stateRegistry.find(s => s.code === stateCode);
  if (!entry || !reg) {
    throw new Error(`Unknown jurisdiction code: ${String(stateCode)}`);
  }
  const [code, name] = entry;
  const fed = federalSource(code, 'highways');
  const dedicated = dedicatedFederalStates.includes(code) ? preferredFederalSource(code, 'highways') : null;
  const pointSource = referenceSource(code);
  const agencyRoad = agencyRoadSource(code) || null;
  const isCommunityOnly = communityJurisdictions.includes(code);

  const tiers = [
    {
      tier: 'federal-measured-lrs',
      authority: fed.authority,
      referenceType: 'measured-lrs',
      geometryType: 'polyline',
      url: fed.url,
      datasetYear: 2024,
      metadataReviewed: null,
      dedicatedStateFeed: Boolean(dedicated),
      dedicatedUrl: dedicated ? dedicated.url : null,
      uncertaintyNote: 'Measured HPMS linear-reference ranges (2024 planning snapshot), not physical sign coordinates.'
    }
  ];

  if (pointSource) {
    const dates = extractDatasetDate(pointSource);
    tiers.push({
      tier: isCommunityOnly ? 'community-milestone' : 'agency-point-inventory',
      authority: pointSource.authority,
      referenceType: classifyAgencyType(pointSource),
      geometryType: pointSource.geometry || 'point',
      url: pointSource.url,
      datasetYear: dates.datasetYear,
      metadataReviewed: dates.metadataReviewed,
      uncertaintyNote: isCommunityOnly
        ? 'Community-contributed OpenStreetMap milestones (ODbL); incomplete coverage, route tags, and units may vary.'
        : 'Agency point configuration; live availability, update cadence, and physical sign accuracy are unverified.'
    });
  }

  if (agencyRoad) {
    tiers.push({
      tier: 'supplemental-agency-roadway',
      authority: agencyRoad.authority,
      referenceType: 'supplemental-centerline',
      geometryType: 'polyline',
      url: agencyRoad.url,
      datasetYear: matchYear(agencyRoad.kind),
      metadataReviewed: null,
      uncertaintyNote: agencyRoad.begin
        ? 'Official agency measured roadway segments; ranges do not represent confirmed physical sign positions.'
        : 'Official roadway geometry without published milepost measures; not a sign inventory.'
    });
  }

  return {
    state: code,
    name,
    fips: reg.fips,
    portal: reg.portal,
    hasAgencyPointAdapter: sources.some(s => s.state === code),
    hasDedicatedFederalFeed: Boolean(dedicated),
    hasSupplementalAgencyRoad: Boolean(agencyRoad),
    communityOnlyPoints: isCommunityOnly,
    liveVerified: false,
    physicalSignVerified: false,
    researchNotice: RESEARCH_NOTICE,
    tiers
  };
}

export function auditJurisdictionCoverage() {
  const rows = jurisdictions.map(([code]) => compareJurisdictionSources(code));
  const counts = {
    totalJurisdictions: rows.length,
    federalNationalCoverage: rows.filter(r => r.tiers.some(t => t.tier === 'federal-measured-lrs')).length,
    dedicatedFederalFeeds: rows.filter(r => r.hasDedicatedFederalFeed).length,
    pointConfigurations: rows.filter(r => r.tiers.some(t => t.tier === 'agency-point-inventory' || t.tier === 'community-milestone')).length,
    agencyPointAdapters: rows.filter(r => r.hasAgencyPointAdapter).length,
    communityOnlyJurisdictions: rows.filter(r => r.communityOnlyPoints).length,
    supplementalAgencyRoads: rows.filter(r => r.hasSupplementalAgencyRoad).length,
    agencyWithMetadataReviewDate: rows.filter(r => r.tiers.some(t => t.tier === 'agency-point-inventory' && t.metadataReviewed)).length
  };
  const missingFederal = rows.filter(r => !r.tiers.some(t => t.tier === 'federal-measured-lrs')).map(r => r.state);
  const missingPoints = rows.filter(r => !r.tiers.some(t => t.tier === 'agency-point-inventory' || t.tier === 'community-milestone')).map(r => r.state);
  return {
    schemaVersion: 1,
    offlineConfigurationAuditOnly: true,
    liveVerified: false,
    counts,
    missingFederal,
    missingPoints,
    jurisdictions: rows
  };
}

export function buildOfflineSampleExport(stateCode) {
  const comparison = compareJurisdictionSources(stateCode);
  const reg = stateRegistry.find(s => s.code === comparison.state);
  const [lat, lon] = reg.center;
  return {
    schemaVersion: 1,
    exportType: 'offline-synthetic-sample',
    syntheticSample: true,
    notForNavigationOrDispatch: true,
    researchNotice: RESEARCH_NOTICE,
    redistributionCaveat: 'Synthetic schema example only. Review each source agency terms before caching or redistributing live records.',
    jurisdiction: {
      code: comparison.state,
      name: comparison.name,
      fips: comparison.fips
    },
    sourceComparison: comparison,
    sampleRecords: [
      {
        recordClass: 'synthetic-example-federal-segment',
        route: 'SYNTH-ROUTE-1',
        beginPoint: 0.0,
        endPoint: 1.0,
        lat: Number(lat.toFixed(4)),
        lon: Number(lon.toFixed(4)),
        referenceType: 'measured-lrs',
        isPhysicalSign: false,
        note: 'Synthetic example record for schema and provenance testing only.'
      },
      {
        recordClass: comparison.communityOnlyPoints ? 'synthetic-example-community-node' : 'synthetic-example-agency-point',
        route: 'SYNTH-ROUTE-1',
        marker: '0.5',
        lat: Number((lat + 0.005).toFixed(4)),
        lon: Number((lon + 0.005).toFixed(4)),
        referenceType: comparison.communityOnlyPoints ? 'community-milestone' : 'agency-reference-point',
        isPhysicalSign: false,
        note: 'Placeholder synthetic coordinate offset from jurisdiction centroid; not a real highway marker.'
      }
    ]
  };
}

export function formatResearchRouteReport(route, meta = {}) {
  if (!route || !Array.isArray(route.steps) || route.steps.length < 2) {
    throw new Error('A normalized route with at least two steps is required.');
  }
  if (!Number.isFinite(route.distance) || route.distance < 0 || !Number.isFinite(route.duration) || route.duration < 0) {
    throw new Error('Route distance and duration must be finite non-negative numbers.');
  }
  const provider = String(meta.provider || 'FOSSGIS public OSRM routing server (OpenStreetMap data, ODbL)');
  const generatedAt = typeof meta.generatedAt === 'string' && meta.generatedAt.trim() ? meta.generatedAt.trim() : new Date().toISOString();
  const payload = {
    reportBanner: 'RESEARCH-ONLY ROUTE REPORT (NOT FOR DRIVING, NAVIGATION, OR DISPATCH)',
    schemaVersion: 1,
    generatedAt,
    providerAttribution: provider,
    milepostDerived: false,
    notForNavigationOrDispatch: true,
    disclaimers: [
      'Route geometry and instructions are independent of physical milepost signs.',
      'No live traffic, road closures, automatic rerouting, or road-network map matching is performed.',
      'Estimated duration and distances are provider estimates only; confirm posted signs and restrictions independently.'
    ],
    summary: {
      distanceMeters: route.distance,
      durationSeconds: route.duration,
      stepCount: route.steps.length
    },
    steps: route.steps.map((s, idx) => ({
      step: idx + 1,
      type: String(s.type || 'unknown'),
      distanceMeters: Number.isFinite(s.distance) ? s.distance : null,
      instruction: String(s.text || 'Follow posted signs')
    }))
  };
  const lines = [
    payload.reportBanner,
    `Generated: ${payload.generatedAt}`,
    `Provider: ${payload.providerAttribution}`,
    `Distance: ${Math.round(payload.summary.distanceMeters)} m | Estimated duration: ${Math.round(payload.summary.durationSeconds / 60)} min | Steps: ${payload.summary.stepCount}`,
    'Independent of mileposts: true',
    '',
    'Disclaimers:',
    ...payload.disclaimers.map(d => `- ${d}`),
    '',
    'Steps:',
    ...payload.steps.map(s => `${s.step}. [${s.type}] ${s.instruction} (${s.distanceMeters !== null ? Math.round(s.distanceMeters) + ' m' : 'n/a'})`)
  ];
  return {
    json: payload,
    text: lines.join('\n') + '\n'
  };
}
