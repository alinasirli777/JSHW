// Домашняя работа 11. Асинхронность и Promise
console.log('Старт! Файл подключён');

// Ваш код — ниже.
const dishes = [
    'Жаркое с пряностями',
    'Похлёбка с грибами',
    'Запечённая утка',
    'Пирог с дичью',
    'Сырная лепёшка'
];

const success = document.querySelector('#success');
const failure = document.querySelector('#failure');
const result = document.querySelector('#result');
const retry = document.querySelector('#retry');
const loading = document.querySelector('#loading');

success.addEventListener('click', () => {
    runOrder(false);
});

failure.addEventListener('click', () => {
    runOrder(true);
});

retry.addEventListener('click', () => {
    runOrder(false);
});

function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

function order(fail = false) {
    return wait(500).then(() => {
        if (fail) {
            throw new Error('На кухне закончились продукты');
        }
        return dishes[Math.floor(Math.random() * dishes.length)];
    });
}

function serve(dish) {
    return `Подано: ${dish}`;
}

function runOrder(fail = false) {
    loading.textContent = 'Готовим...';
    result.textContent = '';
    success.disabled = true;
    failure.disabled = true;
    retry.disabled = true;
    return order(fail).then(serve).then((message) => {
        result.textContent = message;
    }).catch((error) => {
        result.textContent = error.message;
    }).finally(() => {
        loading.textContent = 'Ожидание';
        success.disabled = false;
        failure.disabled = false;
        retry.disabled = false;
    });
}