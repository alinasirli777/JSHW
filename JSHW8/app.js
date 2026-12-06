// Домашняя работа 10. JSON и сохранение данных
console.log('Старт! Файл подключён');

// Ваш код — ниже.
class Member {
    constructor(name, experience) {
        this.name = name;
        this.experience = experience;
    }
    toJSON() {
        return { name: this.name, experience: this.experience };
    }
}

const json = document.querySelector('#json');
const list = document.querySelector('#list');
const result = document.querySelector('#result');
const load = document.querySelector('#load');
const exportJSON = document.querySelector('#export');
const save = document.querySelector('#save');
const restore = document.querySelector('#restore');
const clear = document.querySelector('#clear');

let currentTeam = [];

load.addEventListener('click', () => {
    try {
        currentTeam = parseTeam(json.value);
        renderTeam(currentTeam);
        result.textContent = 'Архив загружен';
    } catch (error) {
        result.textContent = 'Ошибка JSON';
    }
});

exportJSON.addEventListener('click', () => {
    json.value = serializeTeam(currentTeam);
    result.textContent = 'JSON выгружен';
});

save.addEventListener('click', () => {
    localStorage.setItem('expedition', serializeTeam(currentTeam));
    result.textContent = 'Архив сохранён';
});

restore.addEventListener('click', restoreTeam);

clear.addEventListener('click', () => {
    localStorage.removeItem('expedition');
    currentTeam = [];
    renderTeam(currentTeam);
    result.textContent = 'Архив очищен';
});

if (localStorage.getItem('expedition')) {
    restoreTeam();
}

function parseTeam(data) {
    const team = JSON.parse(data);
    if (!Array.isArray(team)) {
        throw new Error('Ожидался массив');
    }
    for (const item of team) {
        if (typeof item !== 'object' || !item ||
            typeof item.name !== 'string' ||
            typeof item.experience !== 'number') {
            throw new Error('Неверные данные участника');
        }
    }
    return team.map((item) => new Member(item.name, item.experience));
}

function renderTeam(team) {
    list.innerHTML = '';
    for (const member of team) {
        const memberCard = document.createElement('div');
        memberCard.classList.add('card');
        memberCard.textContent = `${member.name}, опыт: ${member.experience} лет`;
        list.append(memberCard);
    }
}

function serializeTeam(team) {
    return JSON.stringify(team);
}

function restoreTeam () {
    const data = localStorage.getItem('expedition');
    if (!data) {
        result.textContent = 'Сохранённых данных нет';
        return;
    }
    try {
        currentTeam = parseTeam(data);
        renderTeam(currentTeam);
        result.textContent = 'Архив восстановлен';
    } catch (error) {
        result.textContent = 'Ошибка чтения сохранённого архива';
    }
}