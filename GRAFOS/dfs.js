function dfs(inicio, objetivo=null) {
    const ady={}; grafo.nodos.forEach(n=>ady[n]=[]);
    grafo.aristas.forEach(a=>{ ady[a.origen].push(a.destino); ady[a.destino].push(a.origen); });
    const visitados=new Set(), recorrido=[], stack=[inicio];
    while(stack.length>0){
        const nodo=stack.pop();
        if(!visitados.has(nodo)){
            visitados.add(nodo); recorrido.push(nodo);
            if(nodo===objetivo){ return {recorrido, existeCamino:true}; }
            ady[nodo].sort().reverse().forEach(v=>{ if(!visitados.has(v)) stack.push(v); });
        }
    }
    return {recorrido, existeCamino: objetivo?visitados.has(objetivo):false};
}
function ejecutarDFS(){
    const r=dfs('A','G');
    const out=`📋 Recorrido DFS: ${r.recorrido.join(' → ')}\n✅ ¿Existe camino A-G?: ${r.existeCamino?"Sí":"No"}`;
    document.getElementById('dfsResultado').textContent=out;
    resaltar(r.recorrido);
}
