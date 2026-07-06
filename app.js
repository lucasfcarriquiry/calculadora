/*
    DECLARACIÓN DE FUNCIONES

    1. AgregarNumero(numero);
    2. AgregarOperacion(operador);
    3. Limpiar pantalla();
    4. Calcular();

*/

/*
    DOM

    - Botones
    - Pantalla

*/

/*
    DECLARACIÓN DE VARIABLES GLOBALES

    1. OperandoActual
    2. OperandoAnterior
    3. OperacionPendiente

        Oact        Oan         Op
    1.   "5"          0          null
    2.   "5" + "5"    0          null
    3.   "55" + "9"   0          null
    4.   "0"          "559"      "-"
    5.   "0" + "6"    "559"      "-"
    6.   "6" + "4"    "559"      "-"
=   7.   "64"         "559"      "-"
    8.   "0"          "623"      null     
*/

/*
    FUNCIONES

    1. Agregar número(Oact)
    2. Agregar operación (Op)
*/

/*
    RESTRICCIONES

    1. Si OP = null no se puede tocar el =
    2. Solo podemos operar con 2 números
    3. Si yo tengo un signo asignado, no permita tocar otro signo
    4. Si Oac == 0 debe ser distinto al operador "/"
    5. Vamos mostrando la pantalla en cada carga de número

*/

// VARIABLES GLOBALES
let operandoActual = "";
let operandoAnterior = "";
let operacionPendiente = null;

// REFERENCIAS AL DOM
const pantalla = document.getElementById("parrafo-pantalla");

// FUNCIONES
function actualizarPantalla() {
  pantalla.textContent = operandoActual || "0";
}

function agregarNumero(numero) {
  operandoActual += numero;
  actualizarPantalla();
}

function agregarOperacion(op) {
  if (operacionPendiente !== null) return; // Restricción 3
  if (op === "/" && operandoActual === "0") return; // Restricción 4
  operandoAnterior = operandoActual;
  operandoActual = "";
  operacionPendiente = op;
}

function limpiarPantalla() {
  operandoActual = "";
  operandoAnterior = "";
  operacionPendiente = null;
  actualizarPantalla();
}

function calcular() {
  if (operacionPendiente === null) return; // Restricción 1
  const anterior = parseFloat(operandoAnterior);
  const actual = parseFloat(operandoActual);
  let resultado;

  switch (operacionPendiente) {
    case "+": resultado = anterior + actual; break;
    case "-": resultado = anterior - actual; break;
    case "*": resultado = anterior * actual; break;
    case "/": resultado = anterior / actual; break;
  }

  operandoActual = resultado.toString();
  operandoAnterior = "";
  operacionPendiente = null;
  actualizarPantalla();
}

// EVENTOS DE BOTONES
document.getElementById("btn-nroCero").addEventListener("click", () => agregarNumero("0"));
document.getElementById("btn-nroUno").addEventListener("click", () => agregarNumero("1"));
document.getElementById("btn-nroDos").addEventListener("click", () => agregarNumero("2"));
document.getElementById("btn-nroTres").addEventListener("click", () => agregarNumero("3"));
document.getElementById("btn-nroCuatro").addEventListener("click", () => agregarNumero("4"));
document.getElementById("btn-nroCinco").addEventListener("click", () => agregarNumero("5"));
document.getElementById("btn-nroSeis").addEventListener("click", () => agregarNumero("6"));
document.getElementById("btn-nroSiete").addEventListener("click", () => agregarNumero("7"));
document.getElementById("btn-nroOcho").addEventListener("click", () => agregarNumero("8"));
document.getElementById("btn-nroNueve").addEventListener("click", () => agregarNumero("9"));

document.getElementById("btn-suma").addEventListener("click", () => agregarOperacion("+"));
document.getElementById("btn-resta").addEventListener("click", () => agregarOperacion("-"));
document.getElementById("btn-multiplicacion").addEventListener("click", () => agregarOperacion("*"));
document.getElementById("btn-division").addEventListener("click", () => agregarOperacion("/"));

document.getElementById("btn-igual").addEventListener("click", calcular);

// Si querés un botón de limpiar (AC), podés agregarlo en tu HTML y enlazarlo:
const btnLimpiar = document.createElement("button");
btnLimpiar.textContent = "C";
btnLimpiar.className = "rounded p-4 bg-red-400";
btnLimpiar.addEventListener("click", limpiarPantalla);
document.getElementById("div-tecladoNumerico").appendChild(btnLimpiar);





