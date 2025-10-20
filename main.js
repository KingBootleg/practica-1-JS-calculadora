const inputvalor1 = document.getElementById("valor1")
const inputvalor2 = document.getElementById("valor2")
const inputfigura = document.getElementById("figura")
const btn = document.getElementById("btnCalcular")

btn.addEventListener("click", () => {
const v1 = parseInt(inputvalor1.value);
const v2 = parseInt(inputvalor2.value);
const opcion = inputfigura.value;
let area;


switch (opcion) {
    case "triangulo":
        area = (v1 * v2) / 2;
        break;
    case "rectangulo":
        area = (v1 * v2);
        break;
    case "cuadrado":
        area = (v1 * v1);
        break;
    default:
        area = "opcion no valida";
    break;
        
}
document.getElementById("resultado").innerText = "Area: " + area;
});
