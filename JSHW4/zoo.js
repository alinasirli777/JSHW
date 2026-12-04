// ДЗ 5 · Зоопарк 🦁
console.log('Старт! Файл подключён ✅');

// Шаги 1–8: классы пишите здесь
class Animal {
  constructor(name, age) {
    if (typeof name !== 'string' || !name.trim()) {
      throw new Error('Имя не может быть пустым');
    }
    if (typeof age !== 'number' || age < 0 || Number.isNaN(age)) {
      throw new Error('Возраст должен быть положительным числом')
    }
    this.name = name;
    this.age = age;
  }
  info() {
    return `🐾 ${this.name}, ${this.age} г.`;
  }
  voice() {
    return '...';
  }
  speak() {
    return `${this.name}: ${this.voice()}`;
  }
}

class Cat extends Animal {
  voice() {
    return 'Мяу';
  }
}

class Dog extends Animal {
  constructor(name,age,breed) {
    if (typeof breed !== 'string' || !breed.trim()) {
      throw new Error('Порода не может быть пустой');
    }
    super(name,age);
    this.breed = breed;
  }
  voice() {
    return 'Гав';
  }
  info () {
    return `${super.info()}, ${this.breed}`;
  }
}

class Parrot extends Animal {
  constructor(name,age,word) {
    if (typeof word !== 'string' || !word.trim()) {
      throw new Error('Слово не может быть пустым');
    }
    super(name,age);
    this.word = word;
  }
  voice() {
    return `${this.word}! ${this.word}!`
  }
}

class ZooError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ZooError';
  }
}

class Zoo {
  #animals = [];
  add(animal) {
    if (!(animal instanceof Animal)) {
      throw new ZooError('Это не животное');
    }
    for (const a of this.#animals) {
      if (a.name === animal.name) {
        throw new ZooError(`${animal.name} уже есть`);
      }
    }
    this.#animals.push(animal);
    return `✅ ${animal.name} в зоопарке`;
  }
  get size() {
    return this.#animals.length;
  }
  oldest() {
    if (this.#animals.length === 0) {
      return null;
    }
    let oldest = this.#animals[0];
    for (let i = 1; i < this.#animals.length; i++) {
      if (this.#animals[i].age > oldest.age) {
        oldest = this.#animals[i];
      }
    }
    return oldest;
  }
}


// ✅ Проверка базового (шаги 1–3): уберите // и запустите
const cat = new Cat('Барсик', 3);
const dog = new Dog('Рекс', 5, 'овчарка');
console.log(cat.info(), '|', dog.info());
console.log(cat.speak());
console.log(dog.speak());
console.log(dog instanceof Animal);

// ✅ Проверка среднего (шаги 4–6)
const kesha = new Parrot('Кеша', 2, 'Привет');
const zoo = [cat, dog, kesha];
for (const a of zoo) console.log(a.speak());
try {
  new Cat('', 1);
} catch (e) {
  console.log('❌', e.message);
} finally {
  console.log('Проверка завершена');
}

// ✅ Проверка продвинутого (шаги 7–8)
const park = new Zoo();
console.log(park.add(cat));
console.log(park.add(dog));
for (const x of [cat, { name: 'Робот' }]) {
  try {
    console.log(park.add(x));
  } catch (e) {
    console.log(`⚠️ ${e.name}: ${e.message}`);
  }
}
console.log('Животных:', park.size, '| старший:', park.oldest().name);
console.log(Object.getPrototypeOf(Cat.prototype) === Animal.prototype);