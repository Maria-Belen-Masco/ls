function kruskal(){
    const aristasOrdenadas=[...grafo.aristas].sort((a,b)=>a.peso-b.peso);
    const padre={}, rango={}; grafo.nodos.forEach(n=>{padre[n]=n;rango[n]=0;});
    function find(n){ return padre[n]===n?n:padre[n]=find(padre[n]); }
    function unir(u,v){ const ru=find(u), rv=find(v); if(ru!==rv){ if(rango[ru]>rango[rv]) padre[rv]=ru; else{ padre[ru]=rv; if(rango[ru]===rango[rv]) rango[rv]++; } return true;} return false;}
    const mst=[], costoTotal=0; let costo=0;
    for(const a of aristasOrdenadas){ if(unir(a.origen,a.destino)){ mst.push(a); costo+=a.peso; } }
    return {mst,costoTotal:costo};
}
function ejecutarKruskal(){
    const r=kruskal();
    let out="🌳 Árbol MST (Kruskal):\n"; r.mst.forEach(a=>out+=`${a.origen}-${a.destino} (${a.peso}ms)\n`);
    out+=`💰 Costo total: ${r.costoTotal}ms`; document.getElementById('kruskalResultado').textContent=out;
    resaltar([],r.mst);
}
