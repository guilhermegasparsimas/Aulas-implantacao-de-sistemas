// DESAFIO 2 — A Gangue Controlada do Taz 
// 1. Adicione o Taz no início do array de gangue, somente se o array estiver vazio. 
function criarGangue(membros) {
    let gangue = membros.map(membro => membro.toLowerCase());
    console.log('Conjunto inicial: ', gangue)

    return gangue
}    

function adicionarMembroTaz(membros) {
    if (membros.length === 0) {
        membros.unshift('taz')
        console.log('Taz foi adicionado: ', membros)
    } else {
        console.log('Taz não foi adicionado.', membros)
    }
}
// 2. Remova o último membro, a menos que esse membro seja o Taz. 
function removerUltimoMembro(membros) {
    let ultimoElemento = membros[membros.length - 1];
    if (ultimoElemento === "taz") {
        console.log('Taz não pode ser removido ', membros)
    } else {
        membros.pop()
        console.log('O ultimo elemento foi removido', membros)
    }
}
// 3. Remova o primeiro membro somente se o nome dele tiver menos de 5 letras. 
function removerPrimeiroMembro(membros) {
    let primeiroElemento = membros[0];
    if (primeiroElemento.length < 5) {
        membros.shift()
        console.log('Primeiro membro removido', membros)
    } else {
        console.log('Primeiro membro não pode ser removido', membros)
    }
}
// 4. Adicione Tina apenas se existir alguém cujo nome termine com a letra “a”. 
function adicionarMembroTina(membros) {
    let terminaComA = membros.some(nome => nome.toLowerCase().endsWith('a'))
    if (!terminaComA) {
        console.log('Tina não pode ser adicionada! ', membros)
    } else {
        membros.push("Tina")
        console.log('Tina foi adicionada.', membros)
    }
}
// 5. Crie uma cópia contendo apenas os membros com nomes entre 5 e 8 letras.
function copia(membros) {
    let copiaArray = membros.filter(nome => nome.length >= 5 && nome.length <= 8)
    console.log(copiaArray)
}

function montarGangue(membros){
    let conjunto = criarGangue(membros)
    criarGangue(membros)

    adicionarMembroTaz(membros)

    removerUltimoMembro(membros)

    removerPrimeiroMembro(membros)

    adicionarMembroTaz(membros)

    copia(membros)

    console.log("Gangue depois da função", conjunto)
}

montarGangue("Mickey, Minnie")