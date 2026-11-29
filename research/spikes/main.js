const canvas = document.querySelector('canvas');
const engine = new URLSearchParams(location.search).get('engine') || 'babylon';
const report = {engine, userAgent: navigator.userAgent, isolated: crossOriginIsolated};
window.research = {report};
const start = performance.now();
try {
  const loaders={babylon:()=>import('./babylon.js'),three:()=>import('./three.js'),playcanvas:()=>import('./playcanvas.js')};
  if(!loaders[engine])throw Error('Unknown engine');
  await (await loaders[engine]()).run(canvas, report);
  report.loadMs = Math.round(performance.now() - start);
  const {init, NavMeshQuery} = await import('@recast-navigation/core');
  const {generateSoloNavMesh} = await import('@recast-navigation/generators');
  await init();
  // Four adjoining slabs around a central 2 × 2 m obstacle. This tests an
  // actual detour, rather than accepting a straight line as pathfinding.
  const positions = [], indices = [];
  for (const [x0,z0,x1,z1] of [[-5,-5,5,-1],[-5,1,5,5],[-5,-1,-1,1],[1,-1,5,1]]) {
    const i = positions.length / 3;
    positions.push(x0,0,z0,x0,0,z1,x1,0,z1,x1,0,z0);
    indices.push(i,i+1,i+2,i,i+2,i+3);
  }
  const result = generateSoloNavMesh(new Float32Array(positions), new Uint32Array(indices), {
    cs:0.1,ch:0.1,walkableHeight:18,walkableClimb:4,walkableRadius:3,
  });
  if (!result.success) throw Error('Navmesh generation failed');
  const query = new NavMeshQuery(result.navMesh);
  const path = query.computePath({x:-4,y:0,z:0},{x:4,y:0,z:0});
  if (!path.success || path.path.length < 3) throw Error('Missing path around obstacle');
  const collision = path.path.slice(1).some((b,i) => {
    const a = path.path[i];
    for(let step=0; step<=100;step++){
      const t=step/100,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;
      if(Math.abs(x)<0.99 && Math.abs(z)<0.99)return true;
    }
    return false;
  });
  if (collision) throw Error('Path crosses obstacle');
  report.navigation = {pass:true,points:path.path};
  query.destroy();result.navMesh.destroy();
  // A technical browser capability check, not the game's save implementation.
  const db = await new Promise((resolve,reject)=>{
    const q=indexedDB.open('fantes-research',1);
    q.onupgradeneeded=()=>q.result.createObjectStore('heroes',{keyPath:'id'});
    q.onerror=()=>reject(q.error);q.onsuccess=()=>resolve(q.result);
  });
  const tx=db.transaction('heroes','readwrite'),store=tx.objectStore('heroes');
  report.previousHeroes = await new Promise((resolve,reject)=>{
    const q=store.getAll();q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error);
  });
  store.put({id:'a',level:2,appearance:'bronze'});
  store.put({id:'b',level:7,appearance:'iron'});
  await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});
  db.close();
  report.storageWritten = true;
  report.pass = true;
} catch(error) { report.pass = false; report.error = String(error.stack || error); }
document.querySelector('#status').textContent = JSON.stringify(report,null,2);
window.research.done = true;
