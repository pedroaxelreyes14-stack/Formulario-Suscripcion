document.getElementById('suscripcionForm').addEventListener('submit', function(event) {

    event.preventDefault(); 

    
    document.getElementById('emailError').textContent = '';
    document.getElementById('terminosError').textContent = '';

    
    const email = document.getElementById('email').value.trim();
    const terminos = document.getElementById('terminos').checked;

    let isValid = true;

   
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === '') {
        document.getElementById('emailError').textContent = 'Por favor ingresa tu correo.';
        isValid = false;
    } else if (!formatoEmail.test(email)) {
        document.getElementById('emailError').textContent = 'Por favor ingresa un correo válido (ej: nombre@dominio.com).';
        isValid = false;
    }


    if (!terminos) {
        document.getElementById('terminosError').textContent = 'Debes aceptar los términos y condiciones.';
        isValid = false;
    }

    
    if (isValid) {
        alert('¡Te has suscrito correctamente! 🎉');
        
        document.getElementById('suscripcionForm').reset();
    }

});