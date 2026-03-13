// ======================================================
// 1) Tipos primitivos + typeof
// ======================================================

console.log("\n== 1) Tipos primitivos ==");

const texto = "Olá mundo";
const numero = 42;
const booleano = true;
const indefinido = undefined;
const nulo = null;
const grande = 9007199254740991n;
const simbolo = Symbol("id");

console.log(typeof texto); // string
console.log(typeof numero); // number
console.log(typeof booleano); // boolean
console.log(typeof indefinido); // undefined
console.log(typeof nulo); // object (bug histórico do JavaScript)
console.log(typeof grande); // bigint
console.log(typeof simbolo); // symbol


// ======================================================
// 2) BigInt e Symbol
// ======================================================

console.log("\n== 2) BigInt e Symbol ==");

const numeroGrande = 123456789012345678901234567890n;

console.log(numeroGrande); // 123456789012345678901234567890n
console.log(typeof numeroGrande); // bigint

const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2); // false (cada Symbol é único)
console.log(typeof id1); // symbol


// ======================================================
// 3) Operadores matemáticos, lógicos e comparação
// ======================================================

console.log("\n== 3) Operadores ==");

// matemáticos
console.log(5 + 3); // 8
console.log(10 * 2); // 20

// lógicos
console.log(true && false); // false
console.log(true || false); // true

// comparação
console.log(5 > 3); // true
console.log(5 == "5"); // true (comparação com coerção)
console.log(5 === "5"); // false (compara tipo e valor)


// ======================================================
// 4) Concatenação e conversão dinâmica
// ======================================================

console.log("\n== 4) Concatenação e conversão ==");

console.log(2 + "2"); // "22" (concatenação)
console.log(2 + (+"2")); // 4 (conversão para number)

console.log("Idade: " + 25); // "Idade: 25"


// ======================================================
// 5) Escopo léxico e blocos {}
// ======================================================

console.log("\n== 5) Escopo léxico ==");

// bloco isolado
{
  const dentro = "Estou dentro do bloco";
  console.log(dentro); // Estou dentro do bloco
}

// console.log(dentro); // erro se descomentar

// de fora para dentro
const fora = "Variável externa";

{
  console.log(fora); // Variável externa
}

// var vazando do if
if (true) {
  var vazou = "var escapou do bloco";
}

console.log(vazou); // var escapou do bloco


// ======================================================
// 6) Shadowing com const
// ======================================================

console.log("\n== 6) Shadowing com const ==");

const bloco = "valor original";

if (true) {
  console.log(bloco); // valor original

  {
    const bloco = "outro valor";
    console.log(bloco); // outro valor
  }

  console.log(bloco); // valor original
}

console.log(bloco); // valor original


// ======================================================
// 7) Imutabilidade
// ======================================================

console.log("\n== 7) Imutabilidade ==");

let nome = "thiago";

nome.toUpperCase();
console.log(nome); // thiago (não mudou)

nome = nome.toUpperCase();
console.log(nome); // THIAGO


// ======================================================
// 8) Assincronismo com setTimeout
// ======================================================

console.log("\n== 8) Assincronismo ==");

console.log("setTimeout entra na fila e roda depois do código atual");

// exemplo clássico
console.log("A"); // A

setTimeout(() => {
  console.log("B"); // B
}, 0);

console.log("C"); // C

// ordem real: A C B

// segundo exemplo

setTimeout(() => {
  console.log("Timeout 0"); // executa primeiro
}, 0);

setTimeout(() => {
  console.log("Timeout 100"); // executa depois
}, 100);

// ordem: Timeout 0 -> Timeout 100