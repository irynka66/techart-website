document.addEventListener("DOMContentLoaded", () => {
    
    // Плавне прокручування для навігації
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Обробка відправки форми (імітація)
    const form = document.getElementById('contactForm');
    const message = document.getElementById('formMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Зупиняємо стандартне відправлення форми
        
        // Тут зазвичай код для відправки даних на сервер (бекенд)
        
        // Ховаємо форму і показуємо повідомлення подяки
        form.style.display = 'none';
        message.classList.remove('hidden');
    });
});