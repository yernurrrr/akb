// Основной JavaScript для сайта АСС

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех функций
    initEmergencyButton();
    initSmoothScrolling();
    initMobileMenu();
    initReadinessStatus();
    initFormValidation();
    initLanguageSwitcher();
});

// Плавающая кнопка экстренного вызова
function initEmergencyButton() {
    const emergencyButton = document.querySelector('.emergency-button');

    // Добавляем эффект мигания для привлечения внимания
    setInterval(() => {
        emergencyButton.style.opacity = emergencyButton.style.opacity === '0.7' ? '1' : '0.7';
    }, 1000);

    // Обработка клика по кнопке
    emergencyButton.addEventListener('click', function(e) {
        // Добавляем анимацию нажатия
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);

        // Логирование экстренного вызова
        console.log('Экстренный вызов: ' + new Date().toLocaleString());
    });
}

// Плавная прокрутка для якорных ссылок
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Мобильное меню
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Блокировка прокрутки при открытом меню
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Закрытие меню при клике на ссылку
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Закрытие меню при клике вне его
        document.addEventListener('click', function(e) {
            if (!mobileMenuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Закрытие меню при изменении размера экрана
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                mobileMenuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Статус готовности (динамическое обновление)
function initReadinessStatus() {
    const statusElements = document.querySelectorAll('.status-value');

    // Симуляция обновления статуса каждые 30 секунд
    setInterval(() => {
        // Обновляем время последней проверки
        const lastCheck = new Date().toLocaleTimeString();
        console.log('Статус готовности обновлен: ' + lastCheck);

        // Добавляем эффект обновления
        statusElements.forEach(element => {
            element.style.opacity = '0.5';
            setTimeout(() => {
                element.style.opacity = '1';
            }, 200);
        });
    }, 30000);
}

// Валидация форм
function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Валидация обязательных полей
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#e53e3e';
                    isValid = false;
                } else {
                    field.style.borderColor = '#38a169';
                }
            });

            if (isValid) {
                // Отправка формы (здесь можно добавить AJAX)
                console.log('Форма отправлена:', data);
                showNotification('Заявка успешно отправлена!', 'success');
                this.reset();
            } else {
                showNotification('Пожалуйста, заполните все обязательные поля', 'error');
            }
        });
    });
}

// Уведомления
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;

    // Цвета в зависимости от типа
    const colors = {
        success: '#38a169',
        error: '#e53e3e',
        info: '#3182ce'
    };

    notification.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(notification);

    // Анимация появления
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Автоматическое скрытие через 5 секунд
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 5000);
}

// Отслеживание прокрутки для фиксированной шапки
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrollTop = window.pageYOffset;

    if (scrollTop > 100) {
        header.style.background = 'rgba(26, 54, 93, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = 'var(--primary-dark)';
        header.style.backdropFilter = 'none';
    }
});

// Анимация появления элементов при прокрутке
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами для анимации
    const animatedElements = document.querySelectorAll('.capability-item, .service-card, .license-item, .step');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Инициализация анимаций при загрузке
document.addEventListener('DOMContentLoaded', initScrollAnimations);

// Обработка экстренных вызовов
function handleEmergencyCall() {
    const emergencyNumber = '+7-XXX-XXX-XXXX';

    // Показываем подтверждение
    if (confirm('Вы действительно хотите совершить экстренный вызов?')) {
        // Логируем вызов
        console.log('Экстренный вызов совершен:', new Date().toLocaleString());

        // Открываем телефонное приложение
        window.location.href = `tel:${emergencyNumber}`;

        // Показываем уведомление
        showNotification('Экстренный вызов выполнен!', 'success');
    }
}

// Добавляем обработчики для всех кнопок экстренного вызова
document.addEventListener('DOMContentLoaded', function() {
    const emergencyButtons = document.querySelectorAll('.btn-emergency, .emergency-call');
    emergencyButtons.forEach(button => {
        button.addEventListener('click', handleEmergencyCall);
    });
});

// Переключение языков
function initLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    let currentLang = localStorage.getItem('selectedLanguage') || 'ru';

    // Устанавливаем начальный язык
    setLanguage(currentLang);

    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);

            // Сохраняем выбранный язык
            localStorage.setItem('selectedLanguage', lang);

            // Обновляем активную кнопку
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function setLanguage(lang) {
    const elements = document.querySelectorAll('[data-translate]');

    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Обновляем направление текста для арабского/казахского
    if (lang === 'kz') {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'kk');
    } else if (lang === 'en') {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'en');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'ru');
    }
}
