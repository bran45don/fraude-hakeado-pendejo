let mensajes = [
"⚠ SYSTEM WARNING<br><br>Actividad desconocida detectada",
"SECURITY ALERT<br><br>Analizando sistema...",
"ERROR CRÍTICO<br><br>Proceso encontrado",
"ESCANEO EN PROGRESO<br><br>Verificando datos",
"ADVERTENCIA<br><br>Revisión iniciada"
];


function crearVentana(){

let box = document.createElement("div");

box.className = "popup";

box.innerHTML =
mensajes[Math.floor(Math.random()*mensajes.length)];

box.style.left = Math.random()*80 + "%";
box.style.top = Math.random()*80 + "%";

document.body.appendChild(box);


setTimeout(()=>{
box.remove();
},4000);

}


let intervalo = setInterval(crearVentana,1500);



setTimeout(()=>{

clearInterval(intervalo);

document.getElementById("terminal").style.display="none";

document.querySelectorAll(".popup")
.forEach(e=>e.remove());


document.getElementById("final").style.display="block";


},20000);

let porcentaje = 0;

let contadorPorcentaje = setInterval(() => {

    porcentaje++;

    document.getElementById("porcentaje").textContent =
    porcentaje + "%";

    if(porcentaje >= 100){
        clearInterval(contadorPorcentaje);
    }

}, 200);

const texto = "Inicializando protocolo de análisis...";
let i = 0;

function escribirTexto() {

    if (i < texto.length) {

        document.getElementById("typing").textContent += texto.charAt(i);

        i++;

        setTimeout(escribirTexto, 80);

    }

}

escribirTexto();

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letras =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

const letrasArray = letras.split("");

const fontSize = 16;

const columnas = canvas.width / fontSize;

const gotas = [];

for(let x = 0; x < columnas; x++){
    gotas[x] = 1;
}

function dibujarMatrix(){

    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle = "#00ff00";
    ctx.font = fontSize + "px monospace";

    for(let i=0;i<gotas.length;i++){

        const texto =
        letrasArray[Math.floor(Math.random()*letrasArray.length)];

        ctx.fillText(
            texto,
            i * fontSize,
            gotas[i] * fontSize
        );

        if(
            gotas[i] * fontSize > canvas.height &&
            Math.random() > 0.975
        ){
            gotas[i] = 0;
        }

        gotas[i]++;
    }

}

setInterval(dibujarMatrix,35);

document.addEventListener("click", function iniciarSonido(){

    const sonido = document.getElementById("alerta");

    sonido.play().catch(()=>{});

    document.removeEventListener("click", iniciarSonido);

});