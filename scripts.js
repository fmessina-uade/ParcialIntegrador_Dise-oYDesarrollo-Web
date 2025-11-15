document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    const enableDarkMode = () => {
        body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
    };

    const disableDarkMode = () => {
        body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
    };

    if (localStorage.getItem('darkMode') === 'enabled') {
        enableDarkMode();
    }

    darkModeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            disableDarkMode();
        } else {
            enableDarkMode();
        }
    });


    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            document.querySelectorAll('.error-message').forEach(p => p.textContent = '');

            const name = document.getElementById('name');
            if (name.value.trim() === '') {
                isValid = false;
                name.nextElementSibling.textContent = 'El nombre es obligatorio.';
            }

            const email = document.getElementById('email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === '') {
                isValid = false;
                email.nextElementSibling.textContent = 'El email es obligatorio.';
            } else if (!emailRegex.test(email.value)) {
                isValid = false;
                email.nextElementSibling.textContent = 'El formato del email no es válido.';
            }

            const age = document.getElementById('age');
            const ageValue = parseInt(age.value, 10);
            if (age.value.trim() === '') {
                isValid = false;
                age.nextElementSibling.textContent = 'La edad es obligatoria.';
            } else if (isNaN(ageValue) || ageValue < 0 || ageValue > 100) {
                isValid = false;
                age.nextElementSibling.textContent = 'La edad debe ser un número entre 0 y 100.';
            }

            const message = document.getElementById('message');
            if (message.value.trim() === '') {
                isValid = false;
                message.nextElementSibling.textContent = 'El mensaje es obligatorio.';
            }

            if (isValid) {
                alert('Mensaje enviado exitosamente.');
                contactForm.reset();
            }
        });
    }
});