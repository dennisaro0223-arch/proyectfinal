const form = document.getElementById('registrationForm');
const nombre = document.getElementById('nombre');
const email = document.getElementById('email');
const password = document.getElementById('password');
const successAlert = document.getElementById('successAlert');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const isNombreValid = validarNombre();
    const isEmailValid = validarEmail(); 
    const isPasswordValid = validarPassword();

    if (isNombreValid && isEmailValid && isPasswordValid) {
        successAlert.style.display = 'block';

        form.reset();

        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('success');
        });

        setTimeout(() => {
            successAlert.style.display = 'none';
        }, 4000);
    }
});

function validarNombre() {
    const valor = nombre.value.trim();
    if(valor === '') {
        mostrarError(nombre, 'El nombre no puede estar vacio.');
        return false;
    } else {
        mostrarExito(nombre);
        return true;
    }
}

function validarEmail(){
    const valor = email.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (valor === '') {
        mostrarError(email, 'El correo electronico es obligatorio.');
        return false;
    } else if (!regexEmail.test(valor)) {
        mostrarError(email, 'El formato del correo no es valido.');
        return false;
    } else {
        mostrarExito(email);
        return true;
    }
}

function validarPassword() {
    const valor = password.value.trim();
    if (valor.length < 6) {
        mostrarError(password, 'La contraseña debe tener al menos 6 caracteres.');
        return false;
    } else {
        mostrarExito(password);
        return true;
    }
}

function mostrarError(input, mensaje) {
    const formGroup = input.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');

    formGroup.classList.add('error');
    formGroup.classList.remove('success');
    errorMessage.innerText = mensaje;
}

function mostrarExito(input) {
    const formGroup = input.parentElement;
    formGroup.classList.add('success');
    formGroup.classList.remove('error');
}

//Validar en tiempo real mientras el usuario escribe

nombre.addEventListener('input', validarNombre);
email.addEventListener('input', validarEmail);
password.addEventListener('input', validarPassword);