const basket = document.getElementById('basket');
const scoreEl = document.getElementById('score');
const progressBar = document.getElementById('progress-bar');
const modal = document.getElementById('surprise-modal');
const messageText = document.getElementById('message-text');

let score = 0;
const WIN_SCORE = 15;
let gameActive = true;
let heartInterval;

const svgHeart1 = `
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ff0844"/>
                <stop offset="100%" stop-color="#ffb199"/>
            </linearGradient>
            <filter id="shadow"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/></filter>
        </defs>
        <path d="M16 28C16 28 3 20.5 3 11.5C3 7.5 6 4.5 10 4.5C12.5 4.5 14.5 5.5 16 7.5C17.5 5.5 19.5 4.5 22 4.5C26 4.5 29 7.5 29 11.5C29 20.5 16 28 16 28Z" fill="url(#g1)" filter="url(#shadow)"/>
    </svg>`;

const svgHeart2 = `
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#c471f5"/>
                <stop offset="100%" stop-color="#fa71cd"/>
            </linearGradient>
            <filter id="shadow2"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.3"/></filter>
        </defs>
        <path d="M16 28C16 28 3 20.5 3 11.5C3 7.5 6 4.5 10 4.5C12.5 4.5 14.5 5.5 16 7.5C17.5 5.5 19.5 4.5 22 4.5C26 4.5 29 7.5 29 11.5C29 20.5 16 28 16 28Z" fill="url(#g2)" filter="url(#shadow2)"/>
    </svg>`;

function moveBasket(x) {
    const basketWidth = basket.clientWidth;
    let newLeft = x;
    
    if (newLeft < basketWidth / 2) newLeft = basketWidth / 2;
    if (newLeft > window.innerWidth - basketWidth / 2) newLeft = window.innerWidth - basketWidth / 2;

    basket.style.left = newLeft + 'px';
}

document.addEventListener('mousemove', (e) => {
    if (!gameActive) return;
    moveBasket(e.clientX);
});

document.addEventListener('touchmove', (e) => {
    if (!gameActive) return;
    e.preventDefault();
    moveBasket(e.touches[0].clientX);
}, { passive: false });

function createHeart() {
    if (!gameActive) return;

    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.zIndex = "5";
    
    heart.innerHTML = Math.random() > 0.5 ? svgHeart1 : svgHeart2;
    heart.style.left = Math.random() * (window.innerWidth - 40) + 'px';
    document.body.appendChild(heart);

    let speedBoost = score * 0.1; 
    let speed = 2 + Math.random() * 3 + speedBoost;
    let top = -50;

    function fall() {
        if (!gameActive) {
            heart.remove();
            return;
        }

        top += speed;
        heart.style.top = top + 'px';

        const basketRect = basket.getBoundingClientRect();
        const heartRect = heart.getBoundingClientRect();

        if (
            heartRect.bottom >= basketRect.top + 10 &&
            heartRect.right >= basketRect.left &&
            heartRect.left <= basketRect.right &&
            heartRect.top < basketRect.bottom
        ) {
            catchHeart(heart);
            return;
        }

        if (top > window.innerHeight) {
            heart.remove();
        } else {
            requestAnimationFrame(fall);
        }
    }
    requestAnimationFrame(fall);
}

function catchHeart(heart) {
    heart.remove();
    score++;
    scoreEl.innerText = score;

    basket.classList.add('basket-catch');
    setTimeout(() => basket.classList.remove('basket-catch'), 150);

    const progress = (score / WIN_SCORE) * 100;
    progressBar.style.width = `${Math.min(progress, 100)}%`;

    if (score >= WIN_SCORE) {
        triggerWin();
    }
}

function triggerWin() {
    gameActive = false;
    clearInterval(heartInterval);

    modal.style.display = 'flex';

    const fullMessage = "Visto che sei così brava a raccogliere cuori... che ne dici di tenere il mio per sempre? Buon San Valentino! 🌹";
    let i = 0;
    const typeWriter = () => {
        if (i < fullMessage.length) {
            messageText.innerHTML += fullMessage.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    typeWriter();
}

heartInterval = setInterval(createHeart, 800);

function createFloatingHeart() {
    if (!gameActive) return;

    const fHeart = document.createElement('div');
    fHeart.classList.add('floating-heart');
    
    fHeart.innerHTML = svgHeart2; 
    fHeart.style.width = (Math.random() * 20 + 10) + 'px';
    fHeart.style.left = Math.random() * window.innerWidth + 'px';
    
    const duration = Math.random() * 6 + 6;
    fHeart.style.setProperty('--duration', duration + 's');

    document.body.appendChild(fHeart);

    setTimeout(() => {
        fHeart.remove();
    }, duration * 1000);
}

setInterval(createFloatingHeart, 1500);