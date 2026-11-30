// Local experimental route-proximity tracking. Not a road-network match.
import {meters,distanceLabel} from './routing.js';
const validPosition=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=180&&Math.abs(p[1])<=90;
export function projectStep(path,pos){
 if(!validPosition(pos)||!Array.isArray(path)||path.length<2||path.length>100000||!path.every(validPosition))return null;
 const scale=Math.PI/180*6371000,cos=Math.cos(pos[1]*Math.PI/180);if(cos<0.05)return null;
 const xy=p=>[(((p[0]-pos[0]+540)%360)-180)*scale*cos,(p[1]-pos[1])*scale];
 let total=0,best=null;const candidates=[];
 for(let i=1;i<path.length;i++){const a=xy(path[i-1]),b=xy(path[i]),dx=b[0]-a[0],dy=b[1]-a[1],d2=dx*dx+dy*dy,len=meters(path[i-1],path[i]);if(len>20000)return null;if(d2>.01){const t=Math.max(0,Math.min(1,-(a[0]*dx+a[1]*dy)/d2)),c={distance:Math.hypot(a[0]+t*dx,a[1]+t*dy),along:total+t*len};candidates.push(c);if(!best||c.distance<best.distance)best=c;}total+=len;}
 return best?{...best,total,ambiguous:candidates.some(c=>Math.abs(c.along-best.along)>100&&c.distance<best.distance+12)}:null;
}
export const resetProgress=i=>({index:i,along:null,lastTime:null,nearEnd:false,candidate:0});
export function updateProgress(route,state,fix,now=Date.now()){
 const i=state.index,step=route?.steps?.[i],next=route?.steps?.[i+1];
 const hold=(message,kind='uncertain')=>({state:{...state,candidate:0},kind,message});
 if(!step||!validPosition(fix?.position)||!Number.isFinite(fix.accuracy)||fix.accuracy<0||fix.accuracy>25||!Number.isFinite(fix.time)||now-fix.time>15000||fix.time>now+1000||fix.time<=(state.lastTime??-Infinity))return hold('GPS accuracy or freshness insufficient; guidance paused.');
 if(!next)return hold('Last instruction selected; confirm destination independently.','finished');
 const c=projectStep(step.path,fix.position),n=projectStep(next.path,fix.position);if(!c||c.ambiguous||n?.ambiguous)return hold('Route geometry unavailable or ambiguous; use manual step review.');
 const tol=Math.max(20,fix.accuracy+12),remaining=Math.max(0,c.total-c.along);
 if(state.along===null&&c.along>150)return hold('Not near beginning of selected step. Verify step manually.');
 if(state.along!==null&&c.along-state.along>Math.max(100,65*(fix.time-state.lastTime)/1000+60)&&c.distance<=tol)return hold('GPS jump detected; guidance paused.');
 const near=state.nearEnd||(c.distance<=tol&&remaining<Math.max(65,fix.accuracy+25));
 const arrived=next.type==='arrive'&&meters(fix.position,next.location)<=Math.max(15,fix.accuracy);
 const transitioned=n&&n.distance<=tol&&n.along>=Math.max(18,fix.accuracy)&&c.distance>n.distance+8;
 const dt=state.lastTime===null?Infinity:fix.time-state.lastTime;
 const candidate=near&&(transitioned||arrived)&&dt>=750&&dt<=15000?state.candidate+1:0;
 if(candidate>=2){const ns=resetProgress(i+1);ns.along=n?.along??0;ns.lastTime=fix.time;return {state:ns,kind:'advanced',message:next.type==='arrive'?'Near destination; confirm independently.':'Next instruction selected by experimental route proximity.'};}
 if(c.distance>tol&&!(near&&(transitioned||arrived)))return hold('Position does not align with selected route step. Stop safely and recalculate if needed.','off-route');
 if(state.along!==null&&c.along+Math.max(25,fix.accuracy)<state.along&&c.distance<=tol)return hold('Position appears to move backwards along this step; guidance paused.');
 return {state:{index:i,along:c.distance<=tol?Math.max(state.along??0,c.along):state.along,lastTime:fix.time,nearEnd:near,candidate},kind:'tracking',message:(candidate?'Confirming next maneuver… ':'Estimated along-step distance remaining: '+distanceLabel(remaining)+'. ')+'Route proximity only; confirm posted signs.'};
}
