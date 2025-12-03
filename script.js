document.addEventListener("DOMContentLoaded", function() {

    // --- Efeito Typewriter (Máquina de Escrever) ---
    const typewriterElement = document.getElementById('typewriter');
    if (typewriterElement) {
        const phrases = [
            "Desenvolvedor Web",
            "Estudante de Análise de Sistemas",
            "Entusiasta de Tecnologia",
            "Futuro Dev Full-Stack"
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentPhrase = phrases[phraseIndex];

            typewriterElement.textContent =
                currentPhrase.substring(0, charIndex);

            if (!isDeleting) {
                charIndex++;
                if (charIndex === currentPhrase.length) {
                    isDeleting = true;
                    setTimeout(type, 1300);
                    return;
                }
            } else {
                charIndex--;
                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % phrases.length;
                }
            }

            setTimeout(type, isDeleting ? 70 : 100);
        }

        type();
    }

    // --- Fade-in com Glow Roxo ---
    const sectionsToFade = document.querySelectorAll('.fade-in-section');

    if (sectionsToFade.length) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, { threshold: 0.2 });

        sectionsToFade.forEach(section => observer.observe(section));
    }

});
