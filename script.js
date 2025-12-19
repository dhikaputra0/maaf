// --- Configuration ---
const sections = ['landing-section', 'game1-section', 'game2-section', 'final-section', 'success-section'];

// --- Navigation ---
function showSection(sectionId) {
    sections.forEach(id => {
        document.getElementById(id).classList.remove('active-section');
        document.getElementById(id).classList.add('hidden-section');
    });
    document.getElementById(sectionId).classList.remove('hidden-section');
    document.getElementById(sectionId).classList.add('active-section');
}

function startGame1() {
    showSection('game1-section');
    initMemoryGame();
}

// --- Game 1: Memory Match ---
const memoryGrid = document.getElementById('memoryGrid');
const cardValues = ['Maaf', 'Cinta', 'Janji', 'Setia', 'Sabar', 'Sayang', 'Maaf', 'Cinta', 'Janji', 'Setia', 'Sabar', 'Sayang'];
let cardsFlipped = [];
let cardsMatched = [];

function initMemoryGame() {
    memoryGrid.innerHTML = '';
    cardsFlipped = [];
    cardsMatched = [];
    
    // Shuffle
    const shuffledCards = cardValues.sort(() => 0.5 - Math.random());
    
    shuffledCards.forEach((value, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.value = value;
        card.dataset.index = index;
        card.innerText = '?'; // Initial state
        card.addEventListener('click', flipCard);
        memoryGrid.appendChild(card);
    });
}

function flipCard() {
    // Prevent clicking same card or more than 2
    if (cardsFlipped.length === 2) return;
    if (this.classList.contains('flipped') || this.classList.contains('matched')) return;

    this.classList.add('flipped');
    this.innerText = this.dataset.value;
    cardsFlipped.push(this);

    if (cardsFlipped.length === 2) {
        checkForMatch();
    }
}

function checkForMatch() {
    const [card1, card2] = cardsFlipped;
    
    if (card1.dataset.value === card2.dataset.value) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        cardsMatched.push(card1, card2);
        cardsFlipped = [];
        
        if (cardsMatched.length === cardValues.length) {
            setTimeout(() => {
                alert("Hebat! Kamu ingat semua janjiku. Lanjut level 2 ya ❤️");
                startGame2();
            }, 500);
        }
    } else {
        setTimeout(() => {
            card1.classList.remove('flipped');
            card1.innerText = '?';
            card2.classList.remove('flipped');
            card2.innerText = '?';
            cardsFlipped = [];
        }, 1000);
    }
}

// --- Game 2: Catch The Heart ---
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
let score = 0;
let gameLoopId;
let hearts = [];
let basket = { x: 0, width: 60, height: 10 };

function startGame2() {
    showSection('game2-section');
    canvas.width = 300; // Fit container
    canvas.height = 400;
    score = 0;
    scoreEl.innerText = score;
    basket.x = canvas.width / 2 - basket.width / 2;
    hearts = [];
    
    // Start loop
    gameLoop();
    
    // Input handlers
    canvas.addEventListener('mousemove', moveBasket);
    canvas.addEventListener('touchmove', moveBasketTouch, { passive: false });
}

function moveBasket(e) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    basket.x = mouseX - basket.width / 2;
}

function moveBasketTouch(e) {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const touchX = e.touches[0].clientX - rect.left;
    basket.x = touchX - basket.width / 2;
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw Basket
    ctx.fillStyle = '#ff4d6d';
    ctx.fillRect(basket.x, canvas.height - 20, basket.width, basket.height);
    
    // Add Hearts occasionally
    if (Math.random() < 0.03) {
        hearts.push({
            x: Math.random() * (canvas.width - 20),
            y: 0,
            speed: 2 + Math.random() * 2
        });
    }
    
    // Update & Draw Hearts
    for (let i = 0; i < hearts.length; i++) {
        let h = hearts[i];
        h.y += h.speed;
        
        ctx.font = "20px Arial";
        ctx.fillText("❤️", h.x, h.y);
        
        // Collision Detection
        if (h.y > canvas.height - 30 && h.x > basket.x && h.x < basket.x + basket.width) {
            score++;
            scoreEl.innerText = score;
            hearts.splice(i, 1);
            i--;
            
            if (score >= 10) {
                cancelAnimationFrame(gameLoopId);
                setTimeout(() => {
                    showSection('final-section');
                }, 500);
            }
        } else if (h.y > canvas.height) {
            hearts.splice(i, 1);
            i--;
        }
    }
    
    if (score < 10) {
        gameLoopId = requestAnimationFrame(gameLoop);
    }
}

// --- Final Section: No Button Escape ---
const noBtn = document.getElementById('noBtn');

function moveNoBtn() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

function acceptApology() {
    showSection('success-section');
    createConfetti();
}

// --- Background Animation: Floating Hearts ---
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    const heartCount = 15;
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        container.appendChild(heart);
    }
}

// Initialize
createFloatingHearts();

// Confetti Effect (Simple Implementation)
function createConfetti() {
    const colors = ['#ff4d6d', '#ff8fa3', '#fff'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear`;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
    
    // Add simple style for confetti fall keyframes dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            to { transform: translateY(100vh) rotate(720deg); }
        }
    `;
    document.head.appendChild(style);
}
