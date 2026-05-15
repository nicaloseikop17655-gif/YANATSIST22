const submitBtn = document.querySelector('.form-submit');

if (submitBtn) {
    submitBtn.addEventListener('click', function(e) {
        const form = this.closest('form');
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const subject = document.getElementById('subject')?.value;
        const message = document.getElementById('message')?.value;
        const checkbox = document.querySelector('.form-checkbox input')?.checked;
        
        if (!name || !email || !subject || !message || !checkbox) {
            return;
        }
        
        e.preventDefault();
        
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            startVelocity: 20,
            colors: ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff']
        });
        
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 100,
                origin: { y: 0.6, x: 0.3 },
                startVelocity: 25,
            });
        }, 150);
        
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 100,
                origin: { y: 0.6, x: 0.7 },
                startVelocity: 25,
            });
        }, 300);
        
        this.classList.add('confetti-pop');
        setTimeout(() => this.classList.remove('confetti-pop'), 300);
        
        alert('🎉 Спасибо! Ваш вопрос отправлен! 🎉');
        form.reset();
        
        setTimeout(() => window.location.href = '#', 500);
    });
}