// Домашняя работа 12. async/await и параллельные задачи
console.log('Старт! Файл подключён');

// Ваш код — ниже.
const sources = [
    { name: 'Карта маршрута', ms: 150 },
    { name: 'Погода на перевале', ms: 300 },
    { name: 'Запасы провизии', ms: 200 }
];

const loadButton = document.querySelector('#load');
const failButton = document.querySelector('#fail');
const condition = document.querySelector('#loading');
const result = document.querySelector('#result');

loadButton.addEventListener('click', () => {
    run(false);
});

failButton.addEventListener('click', () => {
    run(true);
});

function delay(value, ms, fail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (fail) {
                return reject(new Error('Ошибка загрузки источника'));
            }
            return resolve(value);
        }, ms)
    });
}

async function loadSource(name, ms, fail = false) {
    return await delay(name, ms, fail);
}

async function loadAllSources() {
    const promises = sources.map((source) => loadSource(source.name, source.ms));
    return await Promise.all(promises);
}

async function safeLoad(name, ms, fail = true) {
    try {
        return await loadSource(name, ms, fail);
    } catch (error) {
        return error.message;
    }
}

async function inspectSources() {
    const promises = sources.map((source, index) => loadSource(source.name, source.ms, index === 1));
    return await Promise.allSettled(promises);
}

async function firstSource() {
    const promises = sources.map((source) => loadSource(source.name, source.ms));
    return await Promise.race(promises);
}

async function fallbackSource() {
    const promises = sources.map((source, index) => loadSource(source.name, source.ms, index === 0));
    return await Promise.any(promises);
}

async function run(fail = false) {
    condition.textContent = 'Загрузка...';
    result.textContent = '';
    loadButton.disabled = true;
    failButton.disabled = true;
    try {
        if (!fail) {
            result.textContent = (await loadAllSources()).join(', ');
        }
        else {
            const source = sources[Math.floor(Math.random() * sources.length)];
            await loadSource(source.name, source.ms, true);
        }
    }
    catch (error) {
        result.textContent = error.message;
    }
    finally {
        condition.textContent = 'Готово';
        loadButton.disabled = false;
        failButton.disabled = false;
    }
}