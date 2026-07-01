const ALTURA_MAX = 2.5;
const PESO_MIN = 20;

const calcularIMC = (peso, altura) => {
    const imc = peso / (altura * altura);
    return imc.toFixed(1);
};

const clasificarIMC = (imc) => {
    let resultado;

    if (imc < 18.5) {
        resultado = "Bajo peso";
    } else if (imc< 25) {
        resultado = "Normal";
    } else if (imc < 30) {
        resultado = "Sobrepeso";
    } else {
        resultado = "Obesidad";
    }
    return resultado;
};
const personas = [
    { nombre: "Ana", peso: 60, altura: 1.65 },
    { nombre: "Luis", peso: 90, altura: 1.75 },
    { nombre: "María", peso: 45, altura: 1.60 }
];
for (let i = 0; i < personas.length; i++) {
    const p = personas[i];
    const imc = calcularIMC(p.peso, p.altura);
    const clase = clasificarIMC(parseFloat(imc));

    console.log(`${p.nombre}: IMC = ${imc}, Clasificación = ${clase}`);
}
