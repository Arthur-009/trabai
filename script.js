const loginForm = document.getElementById('login-form');
const messageBox = document.getElementById('message-box');
const googleButton = document.getElementById('google-login');
const appleButton = document.getElementById('apple-login');
const forgotLink = document.querySelector('.forgot-link');
const requestAccessLink = document.getElementById('request-access');

function showMessage(text, type = 'success') {
    messageBox.textContent = text;
    messageBox.className = `message-box ${type}`;
    messageBox.classList.remove('visually-hidden');
}

function clearMessage() {
    messageBox.textContent = '';
    messageBox.className = 'message-box visually-hidden';
}

function isValidEmail(value) {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
}

function handleLogin(event) {
    event.preventDefault();
    clearMessage();

    const username = loginForm.username.value.trim();
    const password = loginForm.password.value.trim();

    if (!username || !password) {
        showMessage('Por favor, preencha o usuário e a senha.', 'error');
        return;
    }

    if (username.includes('@') && !isValidEmail(username)) {
        showMessage('Digite um e-mail válido.', 'error');
        return;
    }

    if (password.length < 6) {
        showMessage('A senha deve ter pelo menos 6 caracteres.', 'error');
        return;
    }

    showMessage('Login realizado com sucesso. Redirecionando...', 'success');
    setTimeout(() => {
        window.location.href = 'treinos.html';
    }, 1200);
}

function handleSocialLogin(provider) {
    clearMessage();

    if (provider === 'Google') {
        showMessage('Redirecionando para o login do Google...', 'success');
        setTimeout(() => {
            window.location.href = 'treinos.html';
        }, 1200);
        return;
    }

    if (provider === 'Apple') {
        showMessage('Entrando com Apple... aguarde um momento.', 'success');
        setTimeout(() => {
            window.location.href = 'treinos.html';
        }, 1200);
        return;
    }

    showMessage(`Abrindo login com ${provider}...`, 'success');
}

function handleForgotPassword(event) {
    event.preventDefault();
    clearMessage();

    const username = loginForm.username.value.trim();

    if (!username) {
        showMessage('Digite seu e-mail ou usuário para redefinir a senha.', 'error');
        return;
    }

    if (username.includes('@') && !isValidEmail(username)) {
        showMessage('Digite um e-mail válido para redefinir a senha.', 'error');
        return;
    }

    showMessage(`Link de redefinição enviado para ${username}. Verifique sua caixa de entrada.`, 'success');
}

function handleRequestAccess(event) {
    event.preventDefault();
    clearMessage();
    showMessage('Solicitação de acesso iniciada. Verifique seu e-mail.', 'success');
}

loginForm.addEventListener('submit', handleLogin);
googleButton.addEventListener('click', () => handleSocialLogin('Google'));
appleButton.addEventListener('click', () => handleSocialLogin('Apple'));
forgotLink.addEventListener('click', handleForgotPassword);
requestAccessLink.addEventListener('click', handleRequestAccess);
