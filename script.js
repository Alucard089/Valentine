// ========================================
// Valentine's Proposal - JavaScript
// ========================================

// Questions array - You can customize these later!
const questions = [
    {
        title: "Will you be my Valentine?",
        subtitle: "I've been meaning to ask you something special..."
    },
    {
        title: "Are you absolutely sure?",
        subtitle: "Guddu won't be happy"
    },
    {
        title: "Really? Not even a little bit?",
        subtitle: "Aunty marbe hya na bolle"
    },
    {
        title: "Okay, final question...",
        subtitle: "Eksthe gym jbo na hya na bolle"
    },
    {
        title: "Please? I promise to love you forever! 💕",
        subtitle: "Hya bol nhle marbooo"
    }
];

let currentQuestion = 0;

// Initialize floating hearts
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '💘', '💞'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
        container.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => heart.remove(), 10000);
    }, 500);
}

// Create confetti explosion
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#ff69b4', '#ff1493', '#ffd700', '#ff6b6b', '#4ecdc4', '#ffe66d', '#ff8c00', '#dc143c'];
    const shapes = ['●', '■', '▲', '★', '💕', '❤️', '💖'];

    // Create multiple waves of confetti
    for (let wave = 0; wave < 3; wave++) {
        setTimeout(() => {
            for (let i = 0; i < 50; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';
                    confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
                    confetti.style.left = Math.random() * 100 + 'vw';
                    confetti.style.top = '-10px';
                    confetti.style.fontSize = (Math.random() * 15 + 10) + 'px';
                    confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
                    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                    container.appendChild(confetti);

                    setTimeout(() => confetti.remove(), 4000);
                }, i * 30);
            }
        }, wave * 500);
    }
}

// Create sad tears animation
function createTears() {
    const container = document.getElementById('tearsContainer');
    const sadEmojis = ['😢', '💧', '🥺', '😿', '💔'];

    // Add sad overlay briefly
    const overlay = document.createElement('div');
    overlay.className = 'sad-overlay';
    document.body.appendChild(overlay);
    setTimeout(() => overlay.remove(), 1000);

    // Create falling tears
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const tear = document.createElement('div');
            tear.className = 'tear';
            tear.textContent = sadEmojis[Math.floor(Math.random() * sadEmojis.length)];
            tear.style.left = Math.random() * 100 + 'vw';
            tear.style.animationDuration = (Math.random() * 1.5 + 1.5) + 's';
            container.appendChild(tear);

            setTimeout(() => tear.remove(), 3000);
        }, i * 50);
    }
}

// Handle YES click
function handleYes() {
    // Hide question card with animation
    const questionCard = document.getElementById('questionCard');
    const successCard = document.getElementById('successCard');

    questionCard.style.animation = 'cardAppear 0.5s ease-out reverse forwards';

    setTimeout(() => {
        questionCard.style.display = 'none';
        successCard.style.display = 'block';

        // Stop floating hearts and create confetti explosion
        createConfetti();

        // Keep creating confetti periodically
        setInterval(createConfetti, 4000);
    }, 500);
}

// Handle NO click
function handleNo() {
    currentQuestion++;

    // Shake the card
    const card = document.getElementById('questionCard');
    card.classList.add('shake');
    setTimeout(() => card.classList.remove('shake'), 500);

    // Create sad animation
    createTears();

    // If we've gone through all questions, they can only say yes
    if (currentQuestion >= questions.length - 1) {
        // Show final question with only YES button
        updateQuestion(questions.length - 1);

        const noBtn = document.getElementById('noBtn');
        noBtn.classList.add('hidden');

        // Make yes button bigger
        const yesBtn = document.getElementById('yesBtn');
        yesBtn.style.fontSize = '1.5rem';
        yesBtn.style.padding = '20px 60px';
        yesBtn.textContent = 'Yes, I will! 💕';
    } else {
        // Shrink the NO button and update question
        updateQuestion(currentQuestion);
        shrinkNoButton(currentQuestion);
    }
}

// Update the question text
function updateQuestion(index) {
    const titleEl = document.getElementById('questionTitle');
    const subtitleEl = document.getElementById('questionSubtitle');

    // Fade out
    titleEl.style.opacity = '0';
    subtitleEl.style.opacity = '0';

    setTimeout(() => {
        titleEl.textContent = questions[index].title;
        subtitleEl.textContent = questions[index].subtitle;

        // Fade in
        titleEl.style.opacity = '1';
        subtitleEl.style.opacity = '1';
    }, 300);

    titleEl.style.transition = 'opacity 0.3s ease';
    subtitleEl.style.transition = 'opacity 0.3s ease';
}

// Shrink the NO button progressively
function shrinkNoButton(stage) {
    const noBtn = document.getElementById('noBtn');

    // Remove previous stage classes
    noBtn.classList.remove('stage-1', 'stage-2', 'stage-3');

    // Add appropriate stage class
    if (stage >= 3) {
        noBtn.classList.add('stage-3');
    } else if (stage >= 2) {
        noBtn.classList.add('stage-2');
    } else if (stage >= 1) {
        noBtn.classList.add('stage-1');
    }

    // Update button text to be sadder
    const noTexts = ['No 💔', 'Still no...', 'Nope 😢', '...no'];
    noBtn.textContent = noTexts[Math.min(stage, noTexts.length - 1)];
}

// Create sparkles on mouse move (for extra magic)
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = e.pageX + 'px';
        sparkle.style.top = e.pageY + 'px';
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 1000);
    }
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();

    // Add entrance animation delay for buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach((btn, index) => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        setTimeout(() => {
            btn.style.transition = 'all 0.5s ease';
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        }, 1000 + (index * 200));
    });
});
