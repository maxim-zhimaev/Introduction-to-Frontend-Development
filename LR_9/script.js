// ===== 1. ТЁМНАЯ ТЕМА + localStorage (на всех страницах) =====
const themeBtn = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    if (themeBtn) themeBtn.textContent = 'Светлая тема';
}

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        themeBtn.textContent = isDark ? 'Светлая тема' : 'Тёмная тема';
    });
}

// ===== 2. ЦИФРОВЫЕ ЧАСЫ В ПОДВАЛЕ (на всех страницах) =====
const clockEl = document.getElementById('clock');

function updateClock() {
    if (clockEl) {
        clockEl.textContent = new Date().toLocaleTimeString('ru-RU');
    }
}
updateClock();
setInterval(updateClock, 1000);

// ===== 3. АНИМАЦИЯ ПРИ СКРОЛЛЕ — Intersection Observer API (на всех страницах) =====
const revealBlocks = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    revealBlocks.forEach((block) => observer.observe(block));
} else {
    revealBlocks.forEach((block) => block.classList.add('visible'));
}

// ===== 4. ГЛАВНАЯ: приветствие и JS-валидация формы обратной связи =====
const greetBtn = document.getElementById('greet-btn');
if (greetBtn) {
    greetBtn.addEventListener('click', () => {
        alert('Добро пожаловать на личный сайт студента группы ПИЖ-б-о-26-2!');
    });
}

const feedbackForm = document.getElementById('feedback-form');
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('fb-name');
        const email = document.getElementById('fb-email');
        const msg = document.getElementById('fb-message');
        const agree = document.getElementById('fb-agree');

        const nameErr = document.getElementById('name-error');
        const emailErr = document.getElementById('email-error');
        const msgErr = document.getElementById('msg-error');
        const agreeErr = document.getElementById('agree-error');
        const successBox = document.getElementById('form-success');

        let isValid = true;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.value.trim().length < 2) {
            nameErr.textContent = 'Введите имя (минимум 2 символа)';
            isValid = false;
        } else {
            nameErr.textContent = '';
        }

        if (!emailPattern.test(email.value.trim())) {
            emailErr.textContent = 'Введите корректный email';
            isValid = false;
        } else {
            emailErr.textContent = '';
        }

        if (msg.value.trim().length < 10) {
            msgErr.textContent = 'Сообщение должно быть не короче 10 символов';
            isValid = false;
        } else {
            msgErr.textContent = '';
        }

        if (!agree.checked) {
            agreeErr.textContent = 'Необходимо согласие на обработку данных';
            isValid = false;
        } else {
            agreeErr.textContent = '';
        }

        if (isValid) {
            successBox.textContent = 'Спасибо, ' + name.value.trim() + '! Сообщение успешно отправлено.';
            feedbackForm.reset();
        } else {
            successBox.textContent = '';
        }
    });
}

// ===== 5. ОБО МНЕ: подробности биографии + интерактивная карта =====
const detailsBtn = document.getElementById('details-btn');
const detailsBox = document.getElementById('bio-details');

if (detailsBtn && detailsBox) {
    detailsBtn.addEventListener('click', () => {
        detailsBox.classList.toggle('hidden');
        detailsBtn.textContent = detailsBox.classList.contains('hidden')
            ? 'Показать подробности'
            : 'Скрыть подробности';
    });
}

const campusMap = document.getElementById('campus-map');
const mapMarker = document.getElementById('map-marker');
const mapCoords = document.getElementById('map-coords');

if (campusMap && mapMarker && mapCoords) {
    campusMap.addEventListener('click', (event) => {
        const rect = campusMap.getBoundingClientRect();
        const x = Math.round(event.clientX - rect.left);
        const y = Math.round(event.clientY - rect.top);

        mapMarker.style.left = x + 'px';
        mapMarker.style.top = y + 'px';
        mapMarker.classList.remove('hidden');
        mapCoords.textContent = 'Координаты метки: X = ' + x + ' px, Y = ' + y + ' px';
    });
}

// ===== 6. ДРУЗЬЯ: динамическое добавление друга =====
const showAddBtn = document.getElementById('show-add-friend');
const addFriendBox = document.getElementById('add-friend-box');
const confirmFriendBtn = document.getElementById('confirm-add-friend');
const friendsList = document.getElementById('friends-list');

if (showAddBtn && addFriendBox) {
    showAddBtn.addEventListener('click', () => {
        addFriendBox.classList.toggle('hidden');
    });
}

if (confirmFriendBtn && friendsList) {
    confirmFriendBtn.addEventListener('click', () => {
        const nameInput = document.getElementById('new-friend-name');
        const hobbyInput = document.getElementById('new-friend-hobby');
        const name = nameInput.value.trim();
        const hobby = hobbyInput.value.trim() || 'Учёба и отдых';

        if (!name) {
            alert('Введите имя друга!');
            return;
        }

        const li = document.createElement('li');
        li.className = 'friend-card';

        const strong = document.createElement('strong');
        strong.textContent = name;

        const p = document.createElement('p');
        p.textContent = 'Интересы: ' + hobby;

        li.appendChild(strong);
        li.appendChild(p);
        friendsList.appendChild(li);

        nameInput.value = '';
        hobbyInput.value = '';
        addFriendBox.classList.add('hidden');
    });
}

// ===== 7. УВЛЕЧЕНИЯ: галерея, слайдер и To-Do с localStorage =====
const galleryMain = document.getElementById('gallery-main');
const galleryCaption = document.getElementById('gallery-caption');
const thumbs = document.querySelectorAll('.thumb');

thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
        galleryMain.src = thumb.src;
        galleryMain.alt = thumb.alt;
        galleryCaption.textContent = thumb.dataset.title;
        thumbs.forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
    });
});

// Слайдер (карусель)
const slides = [
    { src: 'imgur/skiing.jpg', title: 'Горные лыжи — активный зимний отдых' },
    { src: 'imgur/coding.jpg', title: 'Программирование — HTML, CSS, JS и Python' },
    { src: 'imgur/gaming.jpg', title: 'Компьютерные игры — командные матчи с друзьями' }
];
let currentSlide = 0;

const sliderImg = document.getElementById('slider-img');
const sliderCaption = document.getElementById('slider-caption');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');

function renderSlide() {
    if (!sliderImg) return;
    sliderImg.src = slides[currentSlide].src;
    sliderCaption.textContent = (currentSlide + 1) + ' / ' + slides.length + ': ' + slides[currentSlide].title;
}

if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        renderSlide();
    });
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % slides.length;
        renderSlide();
    });
    renderSlide();
}

// To-Do список с сохранением в localStorage
const todoInput = document.getElementById('todo-input');
const todoAddBtn = document.getElementById('todo-add');
const todoList = document.getElementById('todo-list');

if (todoInput && todoAddBtn && todoList) {
    let todos = JSON.parse(localStorage.getItem('my_todos') || '[]');

    function saveTodos() {
        localStorage.setItem('my_todos', JSON.stringify(todos));
    }

    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'todo-item' + (task.done ? ' done' : '');

            const span = document.createElement('span');
            span.className = 'todo-text';
            span.textContent = (task.done ? '✔ ' : '○ ') + task.text;
            span.addEventListener('click', () => {
                todos[index].done = !todos[index].done;
                saveTodos();
                renderTodos();
            });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn btn-danger';
            delBtn.textContent = '✕';
            delBtn.addEventListener('click', () => {
                todos.splice(index, 1);
                saveTodos();
                renderTodos();
            });

            li.appendChild(span);
            li.appendChild(delBtn);
            todoList.appendChild(li);
        });
    }

    todoAddBtn.addEventListener('click', () => {
        const text = todoInput.value.trim();
        if (!text) return;
        todos.push({ text: text, done: false });
        todoInput.value = '';
        saveTodos();
        renderTodos();
    });

    renderTodos();
}

// ===== 8. ГРУППА: скрыть/показать расписание + поиск по таблице студентов =====
const toggleScheduleBtn = document.getElementById('toggle-schedule');
const scheduleWrap = document.getElementById('schedule-wrap');

if (toggleScheduleBtn && scheduleWrap) {
    toggleScheduleBtn.addEventListener('click', () => {
        scheduleWrap.classList.toggle('hidden');
        toggleScheduleBtn.textContent = scheduleWrap.classList.contains('hidden')
            ? 'Показать расписание'
            : 'Скрыть расписание';
    });
}

const studentSearch = document.getElementById('student-search');
const studentRows = document.querySelectorAll('#students-table tbody tr');

if (studentSearch) {
    studentSearch.addEventListener('input', () => {
        const query = studentSearch.value.trim().toLowerCase();
        studentRows.forEach((row) => {
            row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
        });
    });
}

// ===== 9. СПС: уровни архитектуры (localStorage), связи, инфраструктура, фильтр и валидация =====
const toggleInfraBtn = document.getElementById('toggle-infra');
const infraLayer = document.getElementById('infra-layer');

if (toggleInfraBtn && infraLayer) {
    toggleInfraBtn.addEventListener('click', () => {
        infraLayer.classList.toggle('hidden');
        toggleInfraBtn.textContent = infraLayer.classList.contains('hidden')
            ? 'Показать инфраструктурный слой'
            : 'Скрыть инфраструктурный слой';
    });
}

const modeButtons = document.querySelectorAll('.mode-btn');
const modeDesc = document.getElementById('mode-desc');
const modeTexts = {
    context: 'Уровень «Контекст»: оператор взаимодействует с системой мониторинга СПС, получающей телеметрию от датчиков.',
    containers: 'Уровень «Контейнеры»: веб-панель, API Gateway, брокер событий, PostgreSQL и Docker-среда.',
    components: 'Уровень «Компоненты»: панель телеметрии, модуль отчётности, обработчик тревог, кэш Redis и контроллеры RTU.'
};

function setSpsMode(mode) {
    modeButtons.forEach((btn) => btn.classList.toggle('active-tab', btn.dataset.mode === mode));
    if (modeDesc && modeTexts[mode]) modeDesc.textContent = modeTexts[mode];
    localStorage.setItem('sps_mode', mode);
}

if (modeButtons.length > 0) {
    setSpsMode(localStorage.getItem('sps_mode') || 'context');
    modeButtons.forEach((btn) => btn.addEventListener('click', () => setSpsMode(btn.dataset.mode)));
}

// Подсветка взаимосвязей при клике на слой архитектуры
const spsLayers = document.querySelectorAll('.arch-layer');
const relationInfo = document.getElementById('relation-info');

spsLayers.forEach((layer) => {
    layer.addEventListener('click', () => {
        spsLayers.forEach((el) => el.classList.remove('selected', 'linked'));
        layer.classList.add('selected');

        const targets = (layer.dataset.links || '').split(',');
        targets.forEach((id) => {
            const targetEl = document.getElementById(id.trim());
            if (targetEl) targetEl.classList.add('linked');
        });

        if (relationInfo) relationInfo.textContent = layer.dataset.info;
    });
});

// Фильтрация реестра компонентов по слою и технологии
const layerFilter = document.getElementById('layer-filter');
const techSearch = document.getElementById('tech-search');
const compRows = document.querySelectorAll('#components-table tbody tr');

function filterComponents() {
    if (!layerFilter || !techSearch) return;
    const layer = layerFilter.value;
    const query = techSearch.value.trim().toLowerCase();

    compRows.forEach((row) => {
        const matchLayer = (layer === 'all') || (row.dataset.layer === layer);
        const matchText = row.textContent.toLowerCase().includes(query);
        row.style.display = (matchLayer && matchText) ? '' : 'none';
    });
}

if (layerFilter && techSearch) {
    layerFilter.addEventListener('change', filterComponents);
    techSearch.addEventListener('input', filterComponents);
}

// Клиентская валидация формы настроек датчика на sps.html
const telemetryForm = document.getElementById('telemetry-form');
if (telemetryForm) {
    telemetryForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const devName = document.getElementById('device_name');
        const poll = document.getElementById('poll_interval');
        const errBox = document.getElementById('sps-form-error');
        const okBox = document.getElementById('sps-form-ok');

        if (devName.value.trim().length < 3) {
            errBox.textContent = 'Название устройства должно быть не короче 3 символов';
            okBox.textContent = '';
            return;
        }
        const pollVal = Number(poll.value);
        if (pollVal < 100 || pollVal > 60000) {
            errBox.textContent = 'Период опроса должен быть от 100 до 60000 мс';
            okBox.textContent = '';
            return;
        }

        errBox.textContent = '';
        okBox.textContent = 'Настройки для «' + devName.value.trim() + '» сохранены локально!';
    });
}