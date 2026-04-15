/* ===========================
   For Nana 💕 — Interactive Love App
   =========================== */

// ——— State ———
let noClickCount = 0;
let noMoveCount = 0;

// ——— DOM Elements ———
const questionScreen = document.getElementById('question-screen');
const celebrationScreen = document.getElementById('celebration-screen');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const hintText = document.getElementById('hint-text');
const questionText = document.getElementById('question-text');
const catImg = document.getElementById('cat-img');
const buttonsArea = document.getElementById('buttons-area');
const heartsBg = document.getElementById('hearts-bg');

// ——— Hint messages when "No" is dodged ———
const hints = [
  "Oops! The button ran away! 🏃‍♀️",
  "You can't click No, Nana! 😸",
  "The cat said: try again! 🐱",
  "Nope! That button is too fast! ⚡",
  "Are you sure? The button disagrees! 😹",
  "Hehe, nice try! 🐾",
  "The No button is afraid of you! 😱",
  "Even cats know the answer is Yes! 🐱💕",
  "C'mon Nana, you know the truth! 💖",
  "Stop chasing No and embrace Yes! 🥰",
  "The universe says YES! ✨",
  "Every cat in the world is rooting for Yes! 🐈",
];

// ——— Question text changes ———
const questions = [
  "Do you love me?",
  "Are you sure you don't? 🥺",
  "Really really sure? 😢",
  "Pretty please? 🐱",
  "The cat is getting sad... 😿",
  "Last chance... do you love me? 💕",
  "Okay but... do you REALLY not? 🥹",
  "The cat won't stop crying! 😭🐱",
  "Just say yes already! 💖",
  "I'll keep asking forever! ♾️💕",
];

// ——— Cat fact for celebration screen ———
const catFacts = [
  "Cats spend 70% of their lives sleeping. Just like how I could sleep peacefully knowing you love me! 💤",
  "A group of cats is called a 'clowder'. But a group of us is called 'soulmates'! 💕",
  "Cats have over 20 vocalizations. But the best sound is you saying 'I love you'! 🎵",
  "Cats can rotate their ears 180 degrees. I'd turn mine just to hear you say yes! 👂",
  "A cat's purr vibrates at 25-150 Hz — the same frequency that promotes healing. Your love heals me! 💖",
  "Cats have been domesticated for about 10,000 years. I'd love you for 10,000 more! ⏳",
  "Cats can jump up to 6 times their length. My heart jumps even higher when I see you! 🦘",
  "A cat's nose print is unique, like a fingerprint. Just like our love — one of a kind! 🐾",
];

// ——— Floating Hearts Background ———
function createFloatingHearts() {
  const hearts = ['💕', '💖', '💗', '🩷', '♥️', '🤍', '💜', '🐾', '✨'];
  
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (6 + Math.random() * 8) + 's';
    heart.style.animationDelay = (Math.random() * 10) + 's';
    heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    heartsBg.appendChild(heart);
  }
}
createFloatingHearts();

// ——— No Button: Move Away on Hover (desktop) & Touch (mobile) ———
function moveNoButton() {
  noMoveCount++;
  
  const area = buttonsArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  
  // Use viewport dimensions for escape range
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  
  // Calculate safe bounds (keep button visible within viewport with padding)
  const padding = 20;
  const maxX = vw - btnRect.width - padding;
  const maxY = vh - btnRect.height - padding;
  
  let newX, newY;
  let attempts = 0;
  
  // Find a position that's away from the Yes button
  const yesRect = yesBtn.getBoundingClientRect();
  
  do {
    newX = padding + Math.random() * (maxX - padding);
    newY = padding + Math.random() * (maxY - padding);
    attempts++;
  } while (
    attempts < 20 &&
    Math.abs(newX - yesRect.left) < 120 &&
    Math.abs(newY - yesRect.top) < 80
  );
  
  // Position the button fixed on screen
  noBtn.style.position = 'fixed';
  noBtn.style.left = newX + 'px';
  noBtn.style.top = newY + 'px';
  noBtn.style.zIndex = '10';
  noBtn.style.transition = 'left 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
  
  // Show hint
  const hint = hints[Math.min(noMoveCount - 1, hints.length - 1)];
  hintText.textContent = hint;
  hintText.style.animation = 'none';
  hintText.offsetHeight; // trigger reflow
  hintText.style.animation = 'fadeIn 0.4s ease';
  
  // Change question progressively
  if (noMoveCount <= questions.length) {
    questionText.textContent = questions[Math.min(noMoveCount - 1, questions.length - 1)];
  }
  
  // Grow the Yes button progressively  
  if (noMoveCount >= 3) yesBtn.classList.add('growing');
  if (noMoveCount >= 6) yesBtn.classList.add('growing-more');
  if (noMoveCount >= 9) yesBtn.classList.add('growing-max');
  
  // Make the cat sad progressively
  if (noMoveCount >= 3) {
    catImg.style.filter = `saturate(${Math.max(0.4, 1 - noMoveCount * 0.06)})`;
  }
}

// Desktop: hover
noBtn.addEventListener('mouseenter', (e) => {
  e.preventDefault();
  moveNoButton();
});

// Mobile: touchstart (prevent click, just move)
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
}, { passive: false });

// Also handle click as fallback
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveNoButton();
});

// ——— Yes Button Click ———
function onYesClick() {
  // Burst hearts from button position
  const rect = yesBtn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  burstHearts(cx, cy);
  
  // Transition to celebration
  setTimeout(() => {
    questionScreen.classList.remove('active');
    celebrationScreen.classList.add('active');
    startCelebration();
  }, 400);
}

// Make onYesClick globally accessible
window.onYesClick = onYesClick;

// ——— Burst Hearts Effect ———
function burstHearts(x, y) {
  const emojis = ['💖', '💕', '💗', '🩷', '❤️', '✨', '🐱', '🐾'];
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement('span');
    heart.classList.add('burst-heart');
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    
    const angle = (Math.PI * 2 * i) / 15;
    const dist = 80 + Math.random() * 120;
    heart.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
    heart.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
    
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
}

// ——— Celebration Effects ———
function startCelebration() {
  launchConfetti();
  animateLoveMeter();
  showCatFact();
}

// Confetti
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const colors = ['#ff6b81', '#f759ab', '#eb2f96', '#c7a4ff', '#b197fc', '#ffd6e7', '#ffadd2', '#ffd700', '#ff85c0'];
  
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const piece = document.createElement('div');
      piece.classList.add('confetti-piece');
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.width = (6 + Math.random() * 8) + 'px';
      piece.style.height = (6 + Math.random() * 8) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.animationDuration = (2 + Math.random() * 3) + 's';
      piece.style.animationDelay = '0s';
      canvas.appendChild(piece);
      
      setTimeout(() => piece.remove(), 5000);
    }, i * 40);
  }
}

// Love meter animation
function animateLoveMeter() {
  const fill = document.getElementById('love-meter-fill');
  const value = document.getElementById('love-meter-value');
  
  setTimeout(() => {
    fill.style.width = '100%';
    
    // Animate counter
    let current = 0;
    const target = 100;
    const step = target / 60;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
        value.textContent = '∞% — Off the charts! 💕';
      } else {
        value.textContent = Math.round(current) + '%';
      }
    }, 40);
  }, 500);
}

// Cat fact
function showCatFact() {
  const factEl = document.getElementById('cat-fact-text');
  const fact = catFacts[Math.floor(Math.random() * catFacts.length)];
  factEl.textContent = fact;
}

// ——— Restart ———
function restart() {
  // Reset state
  noMoveCount = 0;
  noClickCount = 0;
  
  // Reset UI
  noBtn.style.position = '';
  noBtn.style.left = '';
  noBtn.style.top = '';
  noBtn.style.zIndex = '';
  noBtn.style.transition = '';
  
  yesBtn.classList.remove('growing', 'growing-more', 'growing-max');
  catImg.style.filter = '';
  
  questionText.textContent = questions[0];
  hintText.textContent = '';
  
  // Reset love meter
  document.getElementById('love-meter-fill').style.width = '0%';
  document.getElementById('love-meter-value').textContent = '0%';
  
  // Clear confetti
  document.getElementById('confetti-canvas').innerHTML = '';
  
  // Switch screens
  celebrationScreen.classList.remove('active');
  setTimeout(() => {
    questionScreen.classList.add('active');
  }, 100);
}

window.restart = restart;

// ——— Easter Egg: Konami-style "meow" on rapid cat image clicks ———
let catClickCount = 0;
let catClickTimer = null;

catImg.addEventListener('click', () => {
  catClickCount++;
  
  if (catClickTimer) clearTimeout(catClickTimer);
  catClickTimer = setTimeout(() => { catClickCount = 0; }, 1000);
  
  if (catClickCount >= 5) {
    catClickCount = 0;
    // Meow effect
    const meow = document.createElement('div');
    meow.textContent = '🐱 Meow! Nana is purrfect! 🐱';
    meow.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: linear-gradient(135deg, #f759ab, #c7a4ff);
      color: white;
      font-family: 'Quicksand', sans-serif;
      font-weight: 700;
      font-size: 1.3rem;
      padding: 16px 32px;
      border-radius: 50px;
      z-index: 9999;
      animation: fadeIn 0.3s ease;
      box-shadow: 0 8px 30px rgba(235, 47, 150, 0.4);
    `;
    document.body.appendChild(meow);
    setTimeout(() => {
      meow.style.opacity = '0';
      meow.style.transition = 'opacity 0.5s';
      setTimeout(() => meow.remove(), 500);
    }, 2000);
  }
});

// ——— Prevent context menu on No button (mobile long-press) ———
noBtn.addEventListener('contextmenu', (e) => e.preventDefault());
