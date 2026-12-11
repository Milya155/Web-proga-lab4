console.log("script.js подключён")


/*задание 1*/
const actionBtn = document.getElementById('action-btn');
const secretText = document.getElementById('secret-text');

actionBtn.addEventListener('click', () => {
    secretText.classList.toggle('hidden');
});

/*задание 2*/
const burgerBtn = document.getElementById('burger-btn');
const mainNav = document.getElementById('main-nav');

burgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    const isExpanded = burgerBtn.getAttribute('aria-expanded') === 'true';
    burgerBtn.setAttribute('aria-expanded', !isExpanded);
});

/*задание3*/
const rules = {
    name: (value) => {
        const v = value.trim();
        if (!v) return 'Введите имя';
        if (v.length < 2) return 'Имя — не короче 2 символов';
        return '';
    },
    email: (value) => {
        if (!value.trim()) return 'Введите e-mail';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Проверьте формат: name@example.ru';
        return '';
    },
    phone: (value) => {
        if (!value.trim()) return 'Введите телефон';
        const digits = value.replace(/\D/g, '');
        if (digits.length !== 11) return 'Номер должен содержать 11 цифр';
        return '';
    },
    message: (value) => {
        if (value.trim().length < 10) return 'Опишите вопрос: не меньше 10 символов';
        return '';
    },
    consent: (checked) => {
        if (!checked) return 'Нужно согласие на обработку данных';
        return '';
    }
};

// Задание 4. Сообщения об ошибках
function validateField(inputElement) {
    const name = inputElement.name;
    const value = inputElement.type === 'checkbox' ? inputElement.checked : inputElement.value;
    const errorText = rules[name](value);
    const errorElement = document.getElementById('error-' + name);

    if (errorText) {
        errorElement.textContent = errorText;
        inputElement.classList.add('invalid');
        return false;
    } else {
        errorElement.textContent = '';
        inputElement.classList.remove('invalid');
        return true;
    }
}
// Задание 5. Отправка формы
const form = document.getElementById('contact-form');
const successMessage = document.getElementById('success-message');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const fields = form.querySelectorAll('input[name], textarea[name]');
    let isValid = true;
    let firstInvalid = null;

    fields.forEach(field => {
        const isFieldValid = validateField(field);
        if (!isFieldValid) {
            isValid = false;
            if (!firstInvalid) firstInvalid = field;
        }
    });

    if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        successMessage.classList.add('hidden');
    } else {
        successMessage.textContent = 'Форма успешно отправлена!';
        successMessage.classList.remove('hidden');
        form.reset();
        document.getElementById('char-counter').textContent = '0 / 500';
    }
});
// Задание 6. Счётчик символов
const messageInput = document.getElementById('message');
const charCounter = document.getElementById('char-counter');

messageInput.addEventListener('input', () => {
    charCounter.textContent = `${messageInput.value.length} / 500`;
});