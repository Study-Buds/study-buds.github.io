(() => {
    const form = document.querySelector('#login-form, #signup-form');
    if (!form) {
        return;
    }

    const message = document.getElementById('form-message');
    const button = form.querySelector('button');

    function complete() {
        if (!form.reportValidity()) {
            return;
        }

        if (form.id === 'signup-form' &&
            form.elements.password.value !== form.elements['confirm-password'].value) {
            message.textContent = 'Those passwords do not match.';
            message.dataset.error = 'true';
            form.elements['confirm-password'].focus();
            return;
        }

        form.querySelectorAll('input[type="password"]').forEach(input => {
            input.value = '';
        });
        message.textContent = form.id === 'signup-form' ? "You're all set!" : 'Welcome back!';
        message.dataset.error = 'false';
        try {
            sessionStorage.setItem('study-buds:session', 'active');
        } catch {
            message.textContent = 'Unable to start your session in this browser.';
            message.dataset.error = 'true';
            return;
        }
        window.location.replace('/app/134f2643-d80c-41cb-bf86-2c663c700711/home/');
    }

    button.addEventListener('click', complete);
    form.addEventListener('keydown', event => {
        if (event.key === 'Enter' && event.target instanceof HTMLInputElement) {
            event.preventDefault();
            complete();
        }
    });
})();
