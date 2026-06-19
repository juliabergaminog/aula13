let listaDeNotas = []
 
function atualizarTela(){
    let resultado = document.getElementById("resultado")
    resultado.innerText = listaDeNotas.join(", ")
}
 
function processarDadosDaTurma(){
    let qntdAprovados = 0;
    let qntdRecuperacao = 0;
    let somaNotas = 0;
 
    for(let i = 0; i <listaDeNotas.length; i++){
        if(listaDeNotas[i] >= 7){
            qntdAprovados++
        }else{
            qntdRecuperacao++
        }
        somaNotas +=listaDeNotas[i];
    }
    let media = somaNotas/listaDeNotas.length
    let resultado = document.getElementById("resultado")
    resultado.innerText = `Total de notas: ${listaDeNotas.length}\n Aprovados: ${qntdAprovados}\n Recuperação: ${qntdAprovados}\n Média da turma: ${media.toFixed(1)}`
 
}
 
function cadastrarNota(){
    let input = document.getElementById("notaInput")
    let nota = parseFloat(input.value);
   
    if(nota >= 0 && nota <= 10 && !isNaN(nota)){
        listaDeNotas.push(nota)
        input.value = ""
        input.focus()
       
        processarDadosDaTurma()
    }else{
        alert("Digite uma nota válida entre 0 e 10")
    }
   
}