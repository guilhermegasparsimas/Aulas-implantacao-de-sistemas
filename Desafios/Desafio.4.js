// DESAFIO 4 — O Show Rigoroso do Patolino 
// 1. Adicione Lola e Gaguinho apenas se não houver nomes repetidos. 
function criarLista(convidados) {
     let lista = convidados.map(convidado => convidado.toLowerCase());
    console.log('Lista inicial ', lista)

    return lista
}  

function adicionarGaguinhoLola(convidados, novoNome){
    let repetido = new Set(convidados).size !== convidados.length;
    let jaExiste = convidados.includes(novoNome);

    if (!repetido && !jaExiste) {
        convidados.push("Gaguinho", "Lola");
        console.log(`${novoNome} Lola e gaguinho foram adicionados`);
    } else {
        console.log("Erro: A lista já possui repetições ou o nome já existe.");
    }
    return convidados;
}
// 2. Exiba todos os convidados com join, mas separados por “ | ”. 

// 3. Remova Gaguinho somente se ele estiver na última posição. 
function removerGaguinho(convidados) {
    let ultimoElemento = convidados[convidados.length - 1];
    if (ultimoElemento === "Gaguinho") {
        convidados.pop()
        console.log('Gaguinho removido ', convidados)
    } else {
        console.log('Gaguinho não esta na ultima posição', convidados)
    }
}
// 4. Filtre convidados que tenham pelo menos duas letras iguais repetidas. 
function filterConvidados(personagens){
   

}
// 5. Conte quantos convidados têm exatamente 2 palavras no nome.