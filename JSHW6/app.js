// Домашняя работа 07. События: страница отвечает
console.log('Старт! Файл подключён');

// Ваш код — ниже.
const petNames = ['Барсик', 'Мурка', 'Рекс', 'Пушок', 'Снежок', 'Бобик'];
const energy = document.querySelector('#energy');
const result = document.querySelector('#result');
let energyValue = Number(energy.textContent);

const play = document.querySelector('#play');
play.addEventListener('click', () => {
    updateEnergy(energyValue - 10);
    result.textContent = `Питомец поиграл. Энергия: ${energyValue}`;
});

const feed = document.querySelector('#feed');
feed.addEventListener('click', () => {
    updateEnergy(energyValue + 10);
    result.textContent = `Питомец поел. Энергия: ${energyValue}`;
});

const theme = document.querySelector('#theme');
theme.addEventListener('click', () => {
    document.body.classList.toggle('active');
    result.textContent = document.body.classList.contains('active') ? 'Яркая тема' : 'Обычная тема';
});

const help = document.querySelector('#help');
help.addEventListener('click', (event) => {
    event.preventDefault();
    result.textContent = 'Справка открыта';
});

const command = document.querySelector('#command');
command.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && command.value.trim()) {
        result.textContent = command.value;
        command.value = '';
    } 
});

const pets = document.querySelector('#pets');
pets.addEventListener('click', (event) => {
    const remove = event.target.closest('[data-action="remove"]');
    if (remove) {
        const card = remove.closest('.card');
        card.remove();
        result.textContent = `Убран питомец: ${card.firstChild.textContent.trim()}`;
    }
});

const add = document.querySelector('#add');
add.addEventListener('click', () => {
    if (pets.children.length >= petNames.length) {
        result.textContent = 'Мест больше нет';
        return;
    }
    const petCard = document.createElement('article');
    petCard.classList.add('card');
    const takenNames = Array.from(pets.children).map((card) => card.firstChild.textContent.trim());
    const petName = petNames.find((name) => !takenNames.includes(name));
    petCard.innerHTML = `${petName} <button data-action="remove">Убрать</button>`;
    pets.append(petCard);
    result.textContent = `Добавлен питомец: ${petName}`;
});

const selection = document.querySelector('#selection');
selection.addEventListener('click', () => {
    const select = window.getSelection().toString().trim();
    result.textContent = select ? select : 'Ничего не выделено';
});

function updateEnergy(value) {
    energyValue = Math.min(100, Math.max(0, value));
    energy.textContent = energyValue;
}