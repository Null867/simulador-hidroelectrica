//=========================================
// VARIABLES
//=========================================

let estadoActualSistema = "APAGADO";

// Estados

const estadoActual = document.getElementById("estadoActual");

const apagado = document.getElementById("apagado");
const arranque = document.getElementById("arranque");
const estable = document.getElementById("estable");
const alerta = document.getElementById("alerta");
const frenado = document.getElementById("frenado");

// Botones

const btnEncender = document.getElementById("btnEncender");
const btnEstable = document.getElementById("btnEstable");
const btnAlerta = document.getElementById("btnAlerta");
const btnFrenado = document.getElementById("btnFrenado");
const btnApagar = document.getElementById("btnApagar");

// Sensores

const velocidad = document.getElementById("velocidad");
const presion = document.getElementById("presion");
const caudal = document.getElementById("caudal");
const temperatura = document.getElementById("temperatura");

// Barras

const barraVelocidad = document.getElementById("barraVelocidad");
const barraPresion = document.getElementById("barraPresion");
const barraCaudal = document.getElementById("barraCaudal");
const barraTemperatura = document.getElementById("barraTemperatura");

// Registro

const registro = document.getElementById("registro");

//=========================================
// LIMPIAR ESTADOS
//=========================================

function limpiarEstados(){

    apagado.classList.remove("activo");

    arranque.classList.remove("activo");

    estable.classList.remove("activo");

    alerta.classList.remove("activo");

    frenado.classList.remove("activo");

}

//=========================================
// ACTIVAR ESTADO
//=========================================

function activarEstado(id){

    limpiarEstados();

    document
    .getElementById(id)
    .classList
    .add("activo");

}

//=========================================
// REGISTRO
//=========================================

function agregarRegistro(texto){

    const hora=new Date().toLocaleTimeString();

    registro.innerHTML += `

    <p>

    ${hora} - ${texto}

    </p>

    `;

    registro.scrollTop=registro.scrollHeight;

}//=========================================
// ACTUALIZAR ESTADO
//=========================================

function actualizarSistema(){

    estadoActual.innerHTML = estadoActualSistema;

    activarEstado(estadoActualSistema.toLowerCase());

    switch(estadoActualSistema){

        case "APAGADO":

            velocidad.innerHTML="0 RPM";
            presion.innerHTML="0 BAR";
            caudal.innerHTML="0 m³/s";
            temperatura.innerHTML="20 °C";

            barraVelocidad.style.width="0%";
            barraPresion.style.width="0%";
            barraCaudal.style.width="0%";
            barraTemperatura.style.width="10%";

        break;

        case "ARRANQUE":

            velocidad.innerHTML="650 RPM";
            presion.innerHTML="10 BAR";
            caudal.innerHTML="25 m³/s";
            temperatura.innerHTML="35 °C";

            barraVelocidad.style.width="35%";
            barraPresion.style.width="30%";
            barraCaudal.style.width="30%";
            barraTemperatura.style.width="25%";

        break;

        case "ESTABLE":

            velocidad.innerHTML="1800 RPM";
            presion.innerHTML="30 BAR";
            caudal.innerHTML="95 m³/s";
            temperatura.innerHTML="65 °C";

            barraVelocidad.style.width="100%";
            barraPresion.style.width="80%";
            barraCaudal.style.width="90%";
            barraTemperatura.style.width="65%";

        break;

        case "ALERTA":

            velocidad.innerHTML="1700 RPM";
            presion.innerHTML="40 BAR";
            caudal.innerHTML="120 m³/s";
            temperatura.innerHTML="90 °C";

            barraVelocidad.style.width="90%";
            barraPresion.style.width="100%";
            barraCaudal.style.width="100%";
            barraTemperatura.style.width="95%";

        break;

        case "FRENADO":

            velocidad.innerHTML="300 RPM";
            presion.innerHTML="5 BAR";
            caudal.innerHTML="10 m³/s";
            temperatura.innerHTML="30 °C";

            barraVelocidad.style.width="15%";
            barraPresion.style.width="15%";
            barraCaudal.style.width="10%";
            barraTemperatura.style.width="20%";

        break;

    }

}

//=========================================
// CAMBIAR ESTADO
//=========================================

function cambiarEstado(nuevoEstado){

    const anterior = estadoActualSistema;

    estadoActualSistema = nuevoEstado;

    actualizarSistema();

    agregarRegistro(

        anterior + " ➜ " + nuevoEstado

    );

}//=========================================
// BOTÓN ENCENDER
//=========================================

btnEncender.addEventListener("click",()=>{

    if(estadoActualSistema==="APAGADO"){

        cambiarEstado("ARRANQUE");

    }else{

        agregarRegistro("No es posible encender desde " + estadoActualSistema);

    }

});

//=========================================
// BOTÓN OPERACIÓN NORMAL
//=========================================

btnEstable.addEventListener("click",()=>{

    if(estadoActualSistema==="ARRANQUE"){

        cambiarEstado("ESTABLE");

    }else{

        agregarRegistro("Primero debe pasar por ARRANQUE.");

    }

});

//=========================================
// BOTÓN ALERTA
//=========================================

btnAlerta.addEventListener("click",()=>{

    if(estadoActualSistema==="ESTABLE"){

        cambiarEstado("ALERTA");

    }else{

        agregarRegistro("La alerta solo puede activarse desde ESTABLE.");

    }

});

//=========================================
// BOTÓN FRENADO
//=========================================

btnFrenado.addEventListener("click",()=>{

    if(

        estadoActualSistema==="ESTABLE" ||

        estadoActualSistema==="ALERTA"

    ){

        cambiarEstado("FRENADO");

    }else{

        agregarRegistro("No se puede activar el frenado.");

    }

});

//=========================================
// BOTÓN APAGAR
//=========================================

btnApagar.addEventListener("click",()=>{

    if(

        estadoActualSistema==="FRENADO" ||

        estadoActualSistema==="ARRANQUE"

    ){

        cambiarEstado("APAGADO");

    }else{

        agregarRegistro("Debe pasar por FRENADO para apagar.");

    }

});

//=========================================
// RELOJ
//=========================================

function actualizarHora(){

    const ahora = new Date();

    const hora = ahora.toLocaleTimeString("es-PE");

    const fecha = ahora.toLocaleDateString("es-PE");

    document.getElementById("hora").textContent = hora;

    document.getElementById("fecha").textContent = fecha;

}

setInterval(actualizarHora,1000);

actualizarHora();

//=========================================
// INICIALIZAR SISTEMA
//=========================================

actualizarSistema();

agregarRegistro("Sistema inicializado correctamente.");//=========================================
// MENSAJES DE CADA ESTADO
//=========================================

const mensajes={

    APAGADO:"Sistema apagado correctamente.",

    ARRANQUE:"Iniciando turbina...",

    ESTABLE:"Sistema operando normalmente.",

    ALERTA:"Advertencia: Parámetros fuera del rango.",

    FRENADO:"Frenado de emergencia activado."

};

//=========================================
// COLOR DEL ESTADO
//=========================================

function actualizarColorEstado(){

    switch(estadoActualSistema){

        case "APAGADO":

            estadoActual.style.color="#bdbdbd";
            estadoActual.style.borderColor="#bdbdbd";

        break;

        case "ARRANQUE":

            estadoActual.style.color="#FFD54F";
            estadoActual.style.borderColor="#FFD54F";

        break;

        case "ESTABLE":

            estadoActual.style.color="#00ff99";
            estadoActual.style.borderColor="#00ff99";

        break;

        case "ALERTA":

            estadoActual.style.color="#ff9800";
            estadoActual.style.borderColor="#ff9800";

        break;

        case "FRENADO":

            estadoActual.style.color="#ff3d3d";
            estadoActual.style.borderColor="#ff3d3d";

        break;

    }

}

//=========================================
// ACTUALIZAR CAMBIO DE ESTADO
//=========================================

const cambiarEstadoOriginal = cambiarEstado;

cambiarEstado=function(nuevoEstado){

    cambiarEstadoOriginal(nuevoEstado);

    actualizarColorEstado();

    agregarRegistro(mensajes[nuevoEstado]);

}

//=========================================
// ANIMACIÓN DEL ESTADO
//=========================================

function animarEstadoActivo(){

    const activo=document.querySelector(".estado.activo");

    if(!activo) return;

    activo.animate(

        [

            {

                transform:"scale(.9)"

            },

            {

                transform:"scale(1.08)"

            },

            {

                transform:"scale(1)"

            }

        ],

        {

            duration:500

        }

    );

}

setInterval(animarEstadoActivo,2000);

//=========================================
// REGISTRO AUTOMÁTICO
//=========================================

setInterval(()=>{

    agregarRegistro(

        "Monitor: Sistema en estado " +

        estadoActualSistema

    );

},30000);

//=========================================
// EFECTO PARPADEO ALERTA
//=========================================

setInterval(()=>{

    if(estadoActualSistema==="ALERTA"){

        alerta.classList.toggle("activo");

    }

},700);

//=========================================
// EFECTO PARPADEO FRENADO
//=========================================

setInterval(()=>{

    if(estadoActualSistema==="FRENADO"){

        frenado.classList.toggle("activo");

    }

},400);

//=========================================
// MENSAJE DE BIENVENIDA
//=========================================

window.onload=()=>{

    actualizarSistema();

    actualizarColorEstado();

    agregarRegistro("Simulador iniciado.");

    agregarRegistro("Esperando acciones del operador.");

};