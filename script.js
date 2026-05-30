// --- Эффект печатающегося текста ---
const words = ["Яндекс технологии", "3D в Tinkercad", "Миры Minecraft", "Навыки для Алисы", "Приложения Thunkable", "AI-инжиниринг"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTextElement = document.getElementById("typing-text");

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500; // Пауза в конце фразы
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Пауза перед новой фразой
    }

    setTimeout(typeEffect, typeSpeed);
}

// Запуск анимации текста после загрузки страницы
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});


// --- Кастомный интерактивный курсор ---
const cursor = document.querySelector('.custom-cursor');
const cursorGlow = document.querySelector('.custom-cursor-glow');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Небольшая задержка для эффекта свечения
    setTimeout(() => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    }, 50);
});


// --- Анимация плавного появления блоков (Intersection Observer) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-show');
        }
    });
}, {
    threshold: 0.15 // Блок начнет проявляться, когда 15% его площади видны на экране
});

const hiddenSections = document.querySelectorAll('.section-hidden');
hiddenSections.forEach((section) => observer.observe(section));
