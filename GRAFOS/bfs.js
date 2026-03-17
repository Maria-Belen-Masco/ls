function bfs(inicio, objetivo){
    const ady={}; grafo.nodos.forEach(n=>ady[n]=[]);
    grafo.aristas.forEach(a=>{ ady[a.origen].push(a.destino); ady[a.destino].push(a.origen); });
    const visitados=new Set(), cola=[[inicio,[inicio],0]], distancias={[inicio]:0};
    while(cola.length>0){
        const [nodo,ruta,saltos]=cola.shift();
        if(!visitados.has(nodo)){
            visitados.add(nodo);
            if(nodo===objetivo){ return {rutaEncontrada:ruta,saltos,distancias}; }
            ady[nodo].forEach(v=>{ if(!visitados.has(v)){ cola.push([v,[...ruta,v],saltos+1]); distancias[v]=saltos+1; }});
        }
    }
    return {rutaEncontrada:null,saltos:null,distancias};
}
function ejecutarBFS(){
    const r=bfs('A','G');
    let out=`📏 Distancia mínima A-G: ${r.saltos} saltos\n🛣 Ruta: ${r.rutaEncontrada.join(' → ')}\n`;
    for(const [n,d] of Object.entries(r.distancias)) out+=`A → ${n}: ${d} saltos\n`;
    document.getElementById('bfsResultado').textContent=out;
    const aristasRuta=[]; for(let i=0;i<r.rutaEncontrada.length-1;i++){ aristasRuta.push({origen:r.rutaEncontrada[i],destino:r.rutaEncontrada[i+1]}); }
    resaltar(r.rutaEncontrada,aristasRuta);
}
