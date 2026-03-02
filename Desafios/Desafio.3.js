// DESAFIO 3 — Lista de Caça Inteligente do Hortelino 
// 1. Adicione Pernalonga somente se não for o primeiro elemento já existente. 
function criarConjuntoPersonagens(personagens) {
    let turma = personagens.map(personagem => personagem.toLowerCase());
    console.log('Turma inicial: ', turma)

    return turma
}

function adicionarPersonagemPernalonga(personagens) {
    let primeiroElemento = personagens[0]
    if (primeiroElemento === "Pernalonga") {
        console.log('Pernalonga já existe! ', personagens)
    } else {
        personagens.push("Pernalonga")
        console.log('Pernalonga adicionado!.', personagens)
    }
}
// 2. Adicione Patolino, mas coloque ele no início da lista se ainda não houver aves. 
function adicionarPersonagemPatolino(personagens) {
    personagens.unshift("Patolino")
}
// 3. Remova Patolino apenas se ele estiver após o segundo índice.
function removerPatolino(personagens, indice){

    if(indice > 2){
        personagens.splice(indice, 1)
        console.log("Indice removido com sucesso!")
    } else{
        console.log("O item está entre os 3 primeiros!")
    }
    return personagens;
}
// 4. Adicione Frajola somente se já existir pelo menos 2 integrantes. 
function adicionarFrajola(personagens){
    if(personagens.length >= 2){
        personagens.push("Frajola")
    } else{
        console.log("Frajoa não pode ser adicionado!")
    }
}

// 5. Filtre personagens cujo nome começa com “P” e termina com vogal. 
function filterPH(personagens){
    const vogais = ['a', 'e', 'i', 'o', 'u']
    
    for (let i = personagens.length - 1; i >= 0; i--) {
        let personagem = personagens[i].toLowerCase();
        
        let P = personagem.startsWith('p');
        let vogal = vogais.includes(personagem.slice(-1));
        
        if(!(P && vogal)){
            personagens.splice(i, 1);
        }
    }

}
