function createPet(name = 'Питомец') {
    let hunger = 7;
    let mood = 5;
    let isGone = false;
    let turns = 0;
    name = typeof name === 'string' && name.trim() ? name.trim() : 'Питомец';
    function sleep(hours) {
        if (hours <= 0) {
            return;
        }
        alert(`${name}: Zzz...`);
        sleep(hours - 1);
    }
    return function pet(command) {
        if (typeof command !== 'string') {
            return 'Я не понимаю эту команду. Попробуйте ввести другую команду';
        }
        command = command.trim().toLowerCase();
        if (command === 'stats') {
            return turns;
        }
        if (isGone) {
            return `${name} обиделся и ушёл 😿`;
        }
        switch(command) {
            case 'feed':
                hunger = clamp(hunger + 2);
                mood = clamp(mood + 1);
                break;
            case 'play':
                hunger = clamp(hunger - 1);
                mood = clamp(mood + 2);
                break;
            case 'sleep':
                const hours = Number(prompt(`${name} хочет поспать. Сколько часов?`));
                if (!hours || hours <= 0 || hours > 12 || hours % 1 !== 0) {
                    return 'Некорректное количество часов для сна.';
                }
                sleep(hours);
                hunger = clamp(hunger - 2);
                mood = clamp(mood + 1);
                break;
            case 'status':
                hunger = clamp(hunger - 1);
                break;
            default:
                return 'Я не понимаю эту команду. Попробуйте ввести другую команду';
        }
        turns++;
        if (hunger <= 0) {
            isGone = true;
            return `${name} обиделся и ушёл 😿`;
        }
        const emoji = mood > 7 ? '😺' : mood > 4 ? '😐' : '😿';
        return `${name} ${emoji}: сытость ${hunger}, настроение ${mood}`;
    };
}

function clamp(value, min = 0, max = 10) {
    return Math.max(min, Math.min(max, value));
}

function stats(...values) {
    let total = 0;
    let report = '';
    if (values.length === 0) {
        return 'Нет значений для вычисления статистики.';
    }
    for (let i = 0; i < values.length; i++) {
        if (typeof values[i] !== 'number' || Number.isNaN(values[i]) || values[i] < 0 || values[i] % 1 !== 0) {
            return 'Все значения должны быть целыми неотрицательными числами.';
        }
        total += values[i];
        report += `Питомец ${i + 1} прожил ходов: ${values[i]}\n`;
    }
    return `${report}Всего ходов: ${total}`;
}

const barsik = createPet('Барсик');
const murzik = createPet('Мурзик');
while (true) {
    let currentPet = null;
    const rawPetChoice = prompt('Выберите питомца (1 - Барсик, 2 - Мурзик, 0 - выход):');
    if (rawPetChoice === null) break;
    const petChoice = rawPetChoice.trim().toLowerCase();
    if (petChoice === '1') {
        currentPet = barsik;
    } 
    else if (petChoice === '2') {
        currentPet = murzik;
    }
    else if (petChoice === '0') {
        break;
    }
    else {
        alert('Некорректный выбор питомца. Попробуйте снова.');
        continue;
    }
    const rawCommand = prompt('Введите команду для питомца (feed, play, sleep, status, stats, 0 - выход):');
    if (rawCommand === null) break;
    const command = rawCommand.trim().toLowerCase();
    if (command === '0') break;
    alert(currentPet(command));
}

alert(stats(barsik('stats'), murzik('stats')));

