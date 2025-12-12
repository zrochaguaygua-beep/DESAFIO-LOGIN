
// *** INICIO DE CÓDIGO JAVASCRIPT SIMPLE ***

// Variables globales para guardar los datos (sustituyendo localStorage)
var usuarioRegistrado = {
  nombre: "",
  correo: "",
  pass: ""
};

// Función sencilla para cambiar de sección
function mostrar(id) {
  // Ocultar todas las secciones
  document.getElementById("registro").style.display = "none";
  document.getElementById("login").style.display = "none";
  document.getElementById("recuperar").style.display = "none";

  // Mostrar solo la sección con el ID deseado
  document.getElementById(id).style.display = "block";
}

// REGISTRO SIMPLE: Solo verifica que los campos no estén vacíos
function registrarSimple() {
  var nombre = document.getElementById("regNombre").value;
  var correo = document.getElementById("regCorreo").value;
  var pass = document.getElementById("regPass").value;
  var msg = document.getElementById("mensajeRegistro");

  // Validación simple de campos vacíos
  if (nombre === "" || correo === "" || pass === "") {
    msg.textContent = "Todos los campos son obligatorios.";
    return;
  }

  // Guardar los datos en la variable global
  usuarioRegistrado.nombre = nombre;
  usuarioRegistrado.correo = correo;
  usuarioRegistrado.pass = pass;

  msg.style.color = "green";
  msg.textContent = "Registro exitoso ✔";

  // Vaciar campos y pasar al login
  document.getElementById("regNombre").value = "";
  document.getElementById("regCorreo").value = "";
  document.getElementById("regPass").value = "";

  mostrar("login");
}

// LOGIN SIMPLE: Compara con los datos guardados
function iniciarSimple() {
  var correo = document.getElementById("logCorreo").value;
  var pass = document.getElementById("logPass").value;
  var msg = document.getElementById("mensajeLogin");

  msg.style.color = "red"; // Por defecto, si falla

  // Comprobación simple
  if (correo === usuarioRegistrado.correo && pass === usuarioRegistrado.pass) {
    msg.style.color = "green";
    msg.textContent = "Bienvenido al sistema, " + usuarioRegistrado.nombre + " ✔";

    // Limpiar campos
    document.getElementById("logCorreo").value = "";
    document.getElementById("logPass").value = "";

  } else {
    msg.textContent = "Usuario o contraseña incorrectos.";
  }
}

// RECUPERAR CONTRASEÑA SIMPLE: Solo actualiza si el correo coincide
function actualizarPassSimple() {
  var recCorreo = document.getElementById("recCorreo").value;
  var nueva = document.getElementById("newPass").value;
  var msg = document.getElementById("mensajeRecuperar");

  msg.style.color = "red";

  // Validación simple
  if (recCorreo === "" || nueva === "") {
    msg.textContent = "Debes ingresar tu correo y la nueva contraseña.";
    return;
  }

  // Comprobación de que el correo existe (muy simple)
  if (recCorreo === usuarioRegistrado.correo) {
    // Actualizar contraseña
    usuarioRegistrado.pass = nueva;

    msg.style.color = "green";
    msg.textContent = "Contraseña actualizada ✔ Ahora puedes iniciar sesión.";

    // Limpiar campos
    document.getElementById("recCorreo").value = "";
    document.getElementById("newPass").value = "";

  } else {
    msg.textContent = "El correo ingresado no está registrado.";
  }
}

// *** FIN DE CÓDIGO JAVASCRIPT SIMPLE ***
