// Simula a entrada de dados (você pode adaptar isso para usar módulos como 'readline-sync' para interatividade real)
const notas = {
primeiroBimestre: 7.5,
segundoBimestre: 8.0,
terceiroBimestre: 6.5,
quartoBimestre: 9.0
};

function calcularMedia(notasBimestres) {
const somaNotas = notasBimestres.primeiroBimestre +
                  notasBimestres.segundoBimestre +
                  notasBimestres.terceiroBimestre +
                  notasBimestres.quartoBimestre;
const media = somaNotas / 4;
return media;
}

function exibirBoletim(notasAluno) {
const mediaFinal = calcularMedia(notasAluno);

console.log("--- Boletim Escolar ---");
console.log(`Notas:);
console.log(` 1º Bimestre:  ${notasAluno.primeiroBimestre}`);
console.log("2º Bimestre: ", notasAluno.segundoBimestre);
console.log("3º Bimestre: ", notasAluno.terceiroBimestre);
console.log("4º Bimestre: ", notasAluno.quartoBimestre);
console.log("Média Final: ", mediaFinal.toFixed(2));








