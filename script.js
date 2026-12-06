function calcularCotizacion(){

  let texto1 = document.getElementById("producto").value;
  let texto2 = document.getElementById("cantidad").value;

  let producto = parseInt(texto1);
  let cantidad = parseInt(texto2);

  let precio = 0;

  switch(producto){
    case 1: precio = 8; break;
    case 2: precio = 15; break;
    case 3: precio = 10; break;
    default: precio = 0;
  }

  let total = precio * cantidad;
  let mensaje = "";

  if(precio == 0){
    mensaje = "Ingrese opciÃ³n vÃ¡lida (1, 2 o 3)";
  } else if(cantidad >= 10){
    total = total - (total * 0.10);
    mensaje = "Total con 10% descuento: S/ " + total;
  } else {
    mensaje = "Total a pagar: S/ " + total;
  }

  document.getElementById("resultadoCotizacion").textContent = mensaje;
}

function limpiarCotizacion(){
  document.getElementById("producto").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("resultadoCotizacion").textContent = "";
  document.getElementById("producto").focus();
}

function enviarConsulta(){
  let nombre = document.getElementById("nombreCliente").value;
  let consulta = document.getElementById("consultaCliente").value;
  let mensaje = "";

  if(nombre == "" || consulta == ""){
    mensaje = "Por favor complete todos los campos";
  } else {
    mensaje = "Gracias " + nombre + ", recibimos su consulta: " + consulta;
  }

  document.getElementById("resultadoConsulta").textContent = mensaje;
}

function limpiarConsulta(){
  document.getElementById("nombreCliente").value = "";
  document.getElementById("consultaCliente").value = "";
  document.getElementById("resultadoConsulta").textContent = "";
  document.getElementById("nombreCliente").focus();
}
