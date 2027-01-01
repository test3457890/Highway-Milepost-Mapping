import assert from 'node:assert/strict';
import {
  compareJurisdictionSources,
  auditJurisdictionCoverage,
  buildOfflineSampleExport,
  formatResearchRouteReport
} from './source-comparison.js';
import { jurisdictions } from './data.js';

// All 51 jurisdictions return structured comparison tiers with explicit caveats.
for (const [code] of jurisdictions) {
  const c = compareJurisdictionSources(code);
  assert.equal(c.state, code);
  assert.equal(c.liveVerified, false);
  assert.equal(c.physicalSignVerified, false);
  assert.ok(c.researchNotice.includes('Not for driving'));
  assert.ok(c.tiers.length >= 2, `${code} should have federal + point tier`);
  assert.equal(c.tiers[0].tier, 'federal-measured-lrs');
  assert.equal(c.tiers[0].referenceType, 'measured-lrs');
  assert.equal(c.tiers[0].datasetYear, 2024);
}
assert.throws(() => compareJurisdictionSources('ZZ'));

// Specific tier distinctions.
const az = compareJurisdictionSources('AZ');
assert.equal(az.hasAgencyPointAdapter, true);
assert.equal(az.communityOnlyPoints, false);

const ut = compareJurisdictionSources('UT');
assert.equal(ut.tiers.find(t => t.tier === 'agency-point-inventory').referenceType, 'physical-or-reference-post');

const dc = compareJurisdictionSources('DC');
assert.equal(dc.communityOnlyPoints, true);
assert.equal(dc.hasSupplementalAgencyRoad, true);
assert.equal(dc.tiers.find(t => t.tier === 'community-milestone').referenceType, 'community-milestone');
assert.equal(dc.tiers.find(t => t.tier === 'supplemental-agency-roadway').referenceType, 'supplemental-centerline');

const tx = compareJurisdictionSources('TX');
assert.equal(tx.hasDedicatedFederalFeed, true);
assert.equal(tx.tiers[0].dedicatedStateFeed, true);

// Reproducible 51-jurisdiction coverage audit.
const audit = auditJurisdictionCoverage();
assert.equal(audit.offlineConfigurationAuditOnly, true);
assert.equal(audit.liveVerified, false);
assert.equal(audit.counts.totalJurisdictions, 51);
assert.equal(audit.counts.federalNationalCoverage, 51);
assert.equal(audit.counts.dedicatedFederalFeeds, 12);
assert.equal(audit.counts.pointConfigurations, 51);
assert.equal(audit.counts.agencyPointAdapters, 48);
assert.equal(audit.counts.communityOnlyJurisdictions, 3);
assert.equal(audit.counts.supplementalAgencyRoads, 3);
assert.deepEqual(audit.missingFederal, []);
assert.deepEqual(audit.missingPoints, []);

// Offline synthetic sample export carries explicit non-operational flags.
const sample = buildOfflineSampleExport('ME');
assert.equal(sample.syntheticSample, true);
assert.equal(sample.notForNavigationOrDispatch, true);
assert.equal(sample.sampleRecords.length, 2);
assert.ok(sample.sampleRecords.every(r => r.isPhysicalSign === false));
assert.equal(sample.sampleRecords[1].referenceType, 'community-milestone');

// Research-only route report formatting and validation.
assert.throws(() => formatResearchRouteReport(null));
assert.throws(() => formatResearchRouteReport({ distance: -1, duration: 10, steps: [{}, {}] }));
const report = formatResearchRouteReport(
  {
    distance: 16000,
    duration: 1800,
    steps: [
      { type: 'depart', distance: 8000, text: 'Depart on Synthetic Rd' },
      { type: 'turn', distance: 8000, text: 'Turn right onto Test Ave' },
      { type: 'arrive', distance: 0, text: 'Arrive at destination' }
    ]
  },
  { generatedAt: '2026-12-26T00:00:00Z' }
);
assert.ok(report.text.startsWith('RESEARCH-ONLY ROUTE REPORT (NOT FOR DRIVING, NAVIGATION, OR DISPATCH)'));
assert.equal(report.json.milepostDerived, false);
assert.equal(report.json.notForNavigationOrDispatch, true);
assert.equal(report.json.summary.stepCount, 3);
assert.ok(report.text.includes('Synthetic Rd'));
assert.ok(report.text.includes('Independent of mileposts: true'));

console.log('Source comparison, 51-jurisdiction coverage audit, offline sample export, and research route report assertions passed (offline only).');
