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
  
  // Get the card boundaries so the button stays inside the card
  const card = document.querySelector('.card');
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  
  // Calculate how far the button can move within the card
  // We use translate to shift it from its natural position
  const btnWidth = btnRect.width;
  const btnHeight = btnRect.height;
  const cardPadding = 20;
  
  // Max movement range relative to the button's current natural position
  const maxMoveX = (cardRect.width / 2) - btnWidth / 2 - cardPadding;
  const maxMoveY = 80; // keep vertical movement moderate so it stays in the card
  
  let moveX, moveY;
  let attempts = 0;
  
  // Get current transform to avoid landing in the same spot
  const currentTransform = noBtn.style.transform || '';
  const currentMatch = currentTransform.match(/translate\(([^,]+),\s*([^)]+)\)/);
  const curX = currentMatch ? parseFloat(currentMatch[1]) : 0;
  const curY = currentMatch ? parseFloat(currentMatch[2]) : 0;
  
  do {
    moveX = (Math.random() - 0.5) * 2 * maxMoveX;
    moveY = (Math.random() - 0.5) * 2 * maxMoveY;
    attempts++;
  } while (
    attempts < 30 &&
    Math.abs(moveX - curX) < 50 &&
    Math.abs(moveY - curY) < 30
  );
  
  // Apply the transform — button stays in DOM flow, just visually shifts
  noBtn.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
  noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
  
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
  const flash = document.getElementById('transition-flash');
  
  // Burst hearts from button position
  const rect = yesBtn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  burstHearts(cx, cy);
  
  // Flash transition
  setTimeout(() => {
    flash.classList.add('active');
  }, 300);
  
  // Switch screens during flash
  setTimeout(() => {
    questionScreen.classList.remove('active');
    celebrationScreen.classList.add('active');
    startCelebration();
  }, 700);
  
  // Fade out flash
  setTimeout(() => {
    flash.classList.remove('active');
  }, 1100);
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

// ——— Typewriter Effect ———
let typewriterTimeout = null;

function typeWriter(text, element, speed = 45) {
  const cursor = document.getElementById('typewriter-cursor');
  let i = 0;
  element.textContent = '';
  cursor.style.display = 'inline';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      typewriterTimeout = setTimeout(type, speed);
    } else {
      // Hide cursor after done typing
      setTimeout(() => {
        cursor.style.display = 'none';
      }, 1500);
    }
  }
  type();
}

// ——— Celebration Effects ———
function startCelebration() {
  launchConfetti();
  animateLoveMeter();
  showCatFact();
  
  // Start typewriter message after a brief delay
  setTimeout(() => {
    const messages = [
      "You just made the happiest person (and cat) in the world! Every moment with you feels like a dream, Nana 💕🐱",
      "The stars aligned the day we met, Nana. You're my favorite person in the entire universe 🌟💖",
      "If I had a flower for every time you made me smile, I'd have an endless garden, Nana 🌸💕",
      "You're the reason I believe in magic, Nana. My heart is and always will be yours 🐱✨💖",
    ];
    const msg = messages[Math.floor(Math.random() * messages.length)];
    typeWriter(msg, document.getElementById('typewriter-text'));
  }, 800);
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
  
  // Stop typewriter if running
  if (typewriterTimeout) clearTimeout(typewriterTimeout);
  
  // Reset UI
  noBtn.style.transform = '';
  noBtn.style.transition = '';
  
  yesBtn.classList.remove('growing', 'growing-more', 'growing-max');
  catImg.style.filter = '';
  
  questionText.textContent = questions[0];
  hintText.textContent = '';
  
  // Reset typewriter
  document.getElementById('typewriter-text').textContent = '';
  document.getElementById('typewriter-cursor').style.display = 'inline';
  
  // Reset love meter
  document.getElementById('love-meter-fill').style.width = '0%';
  document.getElementById('love-meter-value').textContent = '0%';
  
  // Clear confetti
  document.getElementById('confetti-canvas').innerHTML = '';
  
  // Flash transition back
  const flash = document.getElementById('transition-flash');
  flash.classList.add('active');
  
  setTimeout(() => {
    celebrationScreen.classList.remove('active');
    questionScreen.classList.add('active');
  }, 400);
  
  setTimeout(() => {
    flash.classList.remove('active');
  }, 800);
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
