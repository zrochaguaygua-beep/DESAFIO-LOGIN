#Documento Explicativo del Sistema de Registro, Login y Recuperación de Contraseña

##1:Explicación de las Expresiones Regulares (Regex):

Estas se usan para validar que los datos que ingresa el usuario cumplan ciertos formatos:
Para esto se usa el **Campo Regex**, es un campo donde se aplica una expresion regular, algunos son esto:
###Nombre completo	/^[A-Za-zÁÉÍÓÚÑáéíóúñ ]+$/	Solo permite letras mayúsculas/minúsculas, acentos, ñ y espacios. Evita números y símbolos.
###Correo /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ Valida un correo con formato estándar: nombre@dominio.extensión.
###Celular /^[0-9]{7,12}$/	Solo números, de 7 a 12 dígitos.
###Contraseña /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/ Requiere al menos:
• 1 letra minúscula
• 1 letra mayúscula
• 1 número
• 1 carácter especial
• Mínimo 6 caracteres

##2:Manejo del Bloqueo

-Cada vez que el usuario **falla** al iniciar sesión, se incrementa un contador de intentos almacenado en localStorage.
-Después de **3 intentos fallidos**, la cuenta se bloquea con:
localStorage.setItem("bloqueada", "si");
-Cuando la cuenta está bloqueada:
No se puede iniciar sesión hasta que se recupere la contraseña.
Se muestra un mensaje en pantalla:
"Cuenta bloqueada por intentos fallidos."
-Se habilita un botón de Recuperar contraseña.
-Cada vez que se inicia sesión correctamente o se actualiza la contraseña, el contador se reinicia a 0.

##3:Cómo se valida la contraseña

Al registrar o actualizar la contraseña, se usa la **regex rPass**:
var rPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/;
El código revisa si cumple con todos los requisitos con:
if (!rPass.test(pass)) {
    msg.innerText = "Contraseña insegura";
    return;
}
-Si no cumple, se muestra un mensaje en pantalla y no se permite continuar.
-Si cumple, se almacena la contraseña en localStorage y se permite seguir con el registro o actualización.

##4:Cómo se actualiza la contraseña olvidada

**El usuario accede al módulo Recuperar contraseña.**
Ingresa una nueva contraseña que debe cumplir la misma regla de seguridad (rPass).
-Al actualizar:
localStorage.setItem("pass", nueva);
localStorage.setItem("bloqueada", "no");
localStorage.setItem("intentos", 0);
-Esto hace que:
*La cuenta se desbloquee.
*Los intentos fallidos se reinicien a 0.
*Se muestre un mensaje en pantalla:
"Contraseña actualizada ✔ Ahora puede iniciar sesión."

##5:Resumen de funcionamiento

###Registro
Se validan todos los campos con expresiones regulares.
Si todo es correcto, se guarda el usuario y contraseña en localStorage.
###Login
Se compara con los datos guardados.
Si la contraseña es incorrecta, se aumenta el contador de intentos.
Después de 3 fallos, la cuenta se bloquea y se muestra el mensaje correspondiente.
###Recuperación
Permite cambiar la contraseña olvidada.
Desbloquea la cuenta y reinicia los intentos fallidos.