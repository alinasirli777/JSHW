// Домашняя работа 09. Валидация, RegExp и cookie
console.log('Старт! Файл подключён');

// Ваш код — ниже.
function validName(name) {
    name = name.trim();
    const code = /[<>]/;
    if (name.length < 2 || name.length > 20 || code.test(name)) {
        return false;
    }
    return true;
}

function validEmail(email) {
    const code = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return code.test(email.trim());
}

function validPassword(password) {
    const codeLatin = /[a-zA-Z]/;
    const codeNoSpace = /^\S+$/;
    const codeDigit = /[0-9]/; 
    return password.length >= 8 && 
    password.length <= 32 && codeLatin.test(password) 
    && codeNoSpace.test(password) && codeDigit.test(password);
}

function validate(name, email, password) {
    if (!validName(name)) {
        return 'Проверьте имя';
    }
    if (!validEmail(email)) {
        return 'Проверьте email';
    }
    if (!validPassword(password)) {
        return 'Проверьте пароль';
    }
    return '';
}

const form = document.querySelector('#form');
const result = document.querySelector('#result');
const login = document.querySelector('#name');
const email = document.querySelector('#email');
const password = document.querySelector('#password');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const error = validate(login.value, email.value, password.value);
    result.textContent = error || 'Данные верны';
});

const save = document.querySelector('#save');
save.addEventListener('click', () => {
    if (!validName(login.value)) {
        result.textContent = 'Сначала введите корректное имя';
        return;
    }
    
    const encodeName = encodeURIComponent(login.value.trim());
    document.cookie = `username=${encodeName}; Path=/; Max-Age=604800; SameSite=Lax`;
    result.textContent = 'Имя сохранено';
});

const load = document.querySelector('#load');
load.addEventListener('click', () => {
    const cookie = document.cookie.split('; ');
    const found = cookie.find((key) => {
        return key.startsWith('username=');
    });
    if (!found) {
        result.textContent = 'Имя не найдено';
        return;
    }
    const username = decodeURIComponent(found.split('=')[1]);
    login.value = username;
    result.textContent = `Сохранённое имя: ${username}`;
});

const remove = document.querySelector('#remove');
remove.addEventListener('click', () => {
    document.cookie = 'username=; Path=/; Max-Age=0; SameSite=Lax';
    login.value = '';
    result.textContent = 'Имя удалено';
});