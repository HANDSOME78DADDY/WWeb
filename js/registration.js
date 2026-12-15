document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reg-form');
    const submitBtn = document.getElementById('submit-btn');

    const fields = {
        surname: document.getElementById('surname'),
        name: document.getElementById('name'),
        patronymic: document.getElementById('patronymic'),
        phone: document.getElementById('phone'),
        email: document.getElementById('email'),
        password: document.getElementById('password')
    };

    const validators = {
        // 1. Фамилия – от 2 до 40 символов; только русские буквы и дефис.
        surname: (value) => {
            if (!value) return 'Введите фамилию.';
            const regex = /^[а-яА-ЯёЁ-]{2,40}$/;
            if (!regex.test(value)) return 'Только русские буквы и дефис (от 2 до 40 символов).';
            return '';
        },
        // 2. Имя – от 2 до 30 символов; только русские буквы.
        name: (value) => {
            if (!value) return 'Введите имя.';
            const regex = /^[а-яА-ЯёЁ]{2,30}$/;
            if (!regex.test(value)) return 'Только русские буквы (от 2 до 30 символов).';
            return '';
        },
        // 3. Отчество – необязательное; при заполнении – от 2 до 40 символов, только русские буквы.
        patronymic: (value) => {
            if (!value) return ''; // Если пустое, то ошибки нет
            const regex = /^[а-яА-ЯёЁ]{2,40}$/;
            if (!regex.test(value)) return 'Только русские буквы (от 2 до 40 символов).';
            return '';
        },
        // 4. Телефон – формат +7 (XXX) XXX-XX-XX.
        phone: (value) => {
            if (!value) return 'Введите телефон.';
            const regex = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;
            if (!regex.test(value)) return 'Формат: +7 (999) 123-45-67.';
            return '';
        },
        // 5. Электронная почта – формат user@example.com.
        email: (value) => {
            if (!value) return 'Введите почту.';
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regex.test(value)) return 'Введите адрес в формате user@example.com.';
            return '';
        },
        // 6. Пароль – от 8 до 32 символов; хотя бы одна цифра; без пробельных символов.
        password: (value) => {
            if (!value) return 'Введите пароль.';
            if (value.length < 8 || value.length > 32) return 'От 8 до 32 символов.';
            if (/\s/.test(value)) return 'Пароль не должен содержать пробелов.';
            if (!/[0-9]/.test(value)) return 'Должна быть хотя бы одна цифра.';
            return '';
        }
    };

    function validateField(fieldName) {
        const input = fields[fieldName];
        const errorSpan = document.getElementById(`error-${fieldName}`);
        const errorText = validators[fieldName](input.value);

        if (errorText) {
            input.classList.add('input-error');
            errorSpan.textContent = errorText;
            return false;
        } else {
            input.classList.remove('input-error');
            errorSpan.textContent = '';
            return true;
        }
    }

    function validateForm() {
        let isValid = true;
        for (let key in fields) {
            if (validators[key](fields[key].value)) isValid = false;
        }
        submitBtn.disabled = !isValid;
    }

    // Добавляем обработчики на все поля
    for (let key in fields) {
        const input = fields[key];

        // Валидация при уходе с поля
        input.addEventListener('blur', () => {
            validateField(key);
            validateForm();
        });

        // Убираем ошибку при вводе
        input.addEventListener('input', () => {
            input.classList.remove('input-error');
            document.getElementById(`error-${key}`).textContent = '';
            validateForm();
        });
    }

    // Обработка отправки
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Отменяем стандартную отправку формы
        let isFormValid = true;

        // Финальная проверка всех полей перед отправкой
        for (let key in fields) {
            if (!validateField(key)) isFormValid = false;
        }

        if (isFormValid) {
            // Очищаем форму перед переходом
            form.reset(); 
            for (let key in fields) {
                fields[key].classList.remove('input-error');
                document.getElementById(`error-${key}`).textContent = '';
            }
            
            // ПЕРЕХОД НА ГЛАВНУЮ СТРАНИЦУ
            // Если главная страница называется по-другому, замени 'index.html' на нужное имя
            window.location.href = 'index.html'; 
        }
    });

    // Начальная проверка при загрузке страницы
    validateForm();
});