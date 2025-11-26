// Функция для отображения текущей даты и времени
function displayCurrentDate() {
    const now = new Date();
    
    // Массивы для названий месяцев и дней недели
    const months = [
        'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
        'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];
    
    const daysOfWeek = [
        'воскресенье', 'понедельник', 'вторник', 'среда', 
        'четверг', 'пятница', 'суббота'
    ];
    
    // Форматирование даты и времени
    const day = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const dayOfWeek = daysOfWeek[now.getDay()];
    
    const dateString = `Сегодня - ${day} ${month} ${year} года, ${hours}:${minutes}:${seconds}, ${dayOfWeek}`;
    
    document.getElementById('currentDate').textContent = dateString;
}

// Функция переключения между заданиями
function showTask(taskNumber) {
    // Скрыть все задания
    document.querySelectorAll('.task-content').forEach(task => {
        task.classList.remove('active');
    });
    
    // Убрать активный класс со всех кнопок
    document.querySelectorAll('.task-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Показать выбранное задание
    document.getElementById(`task${taskNumber}`).classList.add('active');
    
    // Сделать активной соответствующую кнопку
    document.querySelectorAll('.task-btn')[taskNumber - 1].classList.add('active');
}

// ЗАДАНИЕ 1: Анализ изменения знаков в последовательности
function analyzeSequence() {
    const input = document.getElementById('numbersInput').value.trim();
    const resultDiv = document.getElementById('result1');
    
    if (!input) {
        resultDiv.innerHTML = '<p class="negative">Пожалуйста, введите числа</p>';
        return;
    }
    
    try {
        // Разбиваем строку на числа
        const numbers = input.split(/\s+/).map(num => parseFloat(num));
        
        // Проверяем, что введено 10 чисел
        if (numbers.length !== 10 || numbers.some(isNaN)) {
            resultDiv.innerHTML = '<p class="negative">Пожалуйста, введите ровно 10 вещественных чисел через пробел</p>';
            return;
        }
        
        let signChanges = 0;
        let analysisDetails = [];
        
        // Анализируем изменение знаков
        for (let i = 1; i < numbers.length; i++) {
            const current = numbers[i];
            const previous = numbers[i - 1];
            
            const currentSign = Math.sign(current);
            const previousSign = Math.sign(previous);
            
            if (currentSign !== previousSign && currentSign !== 0 && previousSign !== 0) {
                signChanges++;
                analysisDetails.push(`Позиция ${i-1}→${i}: ${previous} → ${current} <span class="negative">(смена знака)</span>`);
            } else {
                analysisDetails.push(`Позиция ${i-1}→${i}: ${previous} → ${current}`);
            }
        }
        
        // Подсчет положительных, отрицательных и нулевых чисел
        const positiveCount = numbers.filter(num => num > 0).length;
        const negativeCount = numbers.filter(num => num < 0).length;
        const zeroCount = numbers.filter(num => num === 0).length;
        
        // Формируем результат
        let resultHTML = `
            <div class="analysis-result">
                <h4>Введенная последовательность:</h4>
                <p><strong>[${numbers.join(', ')}]</strong></p>
                
                <h4>Статистика:</h4>
                <p><span class="positive">Положительных чисел: ${positiveCount}</span></p>
                <p><span class="negative">Отрицательных чисел: ${negativeCount}</span></p>
                <p><span class="zero">Нулевых чисел: ${zeroCount}</span></p>
                
                <h4>Анализ изменения знаков:</h4>
                <p><strong>Количество смен знака: ${signChanges}</strong></p>
                
                <h4>Подробный анализ:</h4>
                ${analysisDetails.map(detail => `<p>${detail}</p>`).join('')}
            </div>
        `;
        
        resultDiv.innerHTML = resultHTML;
        
    } catch (error) {
        resultDiv.innerHTML = `<p class="negative">Ошибка при обработке данных: ${error.message}</p>`;
    }
}

// ЗАДАНИЕ 2: Создание объектов "Млекопитающее"
function Mammal(name, species, habitat, weight, diet) {
    this.name = name;
    this.species = species;
    this.habitat = habitat;
    this.weight = weight;
    this.diet = diet;
    
    // Методы объекта
    this.getInfo = function() {
        return `${this.name} (${this.species})`;
    };
    
    this.getHabitatInfo = function() {
        return `Обитает в: ${this.habitat}`;
    };
    
    this.getDietInfo = function() {
        return `Питание: ${this.diet}, Вес: ${this.weight} кг`;
    };
}

function createMammals() {
    const resultDiv = document.getElementById('result2');
    
    // Создаем 10 экземпляров объекта Млекопитающее
    const mammals = [
        new Mammal('Африканский слон', 'Loxodonta africana', 'Саванны Африки', 6000, 'травоядное'),
        new Mammal('Синий кит', 'Balaenoptera musculus', 'Океаны', 150000, 'планктон'),
        new Mammal('Бурый медведь', 'Ursus arctos', 'Леса Евразии и Северной Америки', 500, 'всеядное'),
        new Mammal('Дельфин-афалина', 'Tursiops truncatus', 'Моря и океаны', 300, 'рыба'),
        new Mammal('Тигр', 'Panthera tigris', 'Леса Азии', 250, 'плотоядное'),
        new Mammal('Жираф', 'Giraffa camelopardalis', 'Саванны Африки', 1200, 'травоядное'),
        new Mammal('Горная горилла', 'Gorilla beringei beringei', 'Горные леса Африки', 160, 'травоядное'),
        new Mammal('Кенгуру', 'Macropus giganteus', 'Саванны Австралии', 85, 'травоядное'),
        new Mammal('Волк', 'Canis lupus', 'Леса и степи', 60, 'плотоядное'),
        new Mammal('Бобр', 'Castor fiber', 'Реки и озера', 30, 'травоядное')
    ];
    
    let resultHTML = '<div class="mammals-list">';
    
    mammals.forEach((mammal, index) => {
        resultHTML += `
            <div class="mammal-item">
                <h4>${index + 1}. ${mammal.getInfo()}</h4>
                <p class="mammal-property">${mammal.getHabitatInfo()}</p>
                <p class="mammal-property">${mammal.getDietInfo()}</p>
                <p class="mammal-property">
                    <button onclick="showMammalDetails(${index})" style="padding: 5px 10px; font-size: 0.9em;">
                        Подробнее
                    </button>
                </p>
            </div>
        `;
    });
    
    resultHTML += '</div>';
    resultDiv.innerHTML = resultHTML;
}

// Дополнительная функция для показа детальной информации о млекопитающем
function showMammalDetails(index) {
    const mammals = [
        new Mammal('Африканский слон', 'Loxodonta africana', 'Саванны Африки', 6000, 'травоядное'),
        new Mammal('Синий кит', 'Balaenoptera musculus', 'Океаны', 150000, 'планктон'),
        new Mammal('Бурый медведь', 'Ursus arctos', 'Леса Евразии и Северной Америки', 500, 'всеядное'),
        new Mammal('Дельфин-афалина', 'Tursiops truncatus', 'Моря и океаны', 300, 'рыба'),
        new Mammal('Тигр', 'Panthera tigris', 'Леса Азии', 250, 'плотоядное'),
        new Mammal('Жираф', 'Giraffa camelopardalis', 'Саванны Африки', 1200, 'травоядное'),
        new Mammal('Горная горилла', 'Gorilla beringei beringei', 'Горные леса Африки', 160, 'травоядное'),
        new Mammal('Кенгуру', 'Macropus giganteus', 'Саванны Австралии', 85, 'травоядное'),
        new Mammal('Волк', 'Canis lupus', 'Леса и степи', 60, 'плотоядное'),
        new Mammal('Бобр', 'Castor fiber', 'Реки и озера', 30, 'травоядное')
    ];
    
    const mammal = mammals[index];
    alert(`Детальная информация:\n\n${mammal.getInfo()}\n${mammal.getHabitatInfo()}\n${mammal.getDietInfo()}\n\nЭто млекопитающее демонстрирует разнообразие животного мира!`);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    displayCurrentDate();
    
    // Обновляем время каждую секунду
    setInterval(displayCurrentDate, 1000);
    
    // Показываем первое задание по умолчанию
    showTask(1);
});