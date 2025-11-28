document.addEventListener('DOMContentLoaded', () => {
  
  // === CONFIG ===
  const textToType = ["Hello Commander.", "I am Shubham.", "Systems Online."];
  const typeSpeed = 50;
  const deleteSpeed = 30;
  
  // === 1. TYPEWRITER EFFECT ===
  const textElement = document.getElementById('typewriter-text');
  let arrayIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    if (!textElement) return;
    const currentString = textToType[arrayIndex];
    
    if (isDeleting) {
      textElement.innerHTML = currentString.substring(0, charIndex - 1);
      charIndex--;
    } else {
      textElement.innerHTML = currentString.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeDelta = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentString.length) {
      typeDelta = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      arrayIndex = (arrayIndex + 1) % textToType.length;
      typeDelta = 500;
    }

    setTimeout(type, typeDelta);
  }
  if(textElement) type();

  // === 2. REALTIME CLOCK ===
  function updateTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        const now = new Date();
        timeElement.textContent = now.toLocaleTimeString('en-GB');
    }
  }
  setInterval(updateTime, 1000);
  updateTime();

  // === 3. LAG-FREE CUSTOM CURSOR ===
  const cursorDot = document.getElementById('cursor-dot');
  const cursorCircle = document.getElementById('cursor-circle');
  
  let targetX = 0, targetY = 0;
  let currentXCircle = 0, currentYCircle = 0;
  const circleSmoothing = 0.15; // Only smooth the circle

  // Mouse Move Event
  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    
    // Instant update for dot
    if (cursorDot) {
      cursorDot.style.left = `${targetX}px`;
      cursorDot.style.top = `${targetY}px`;
    }
    
    // Parallax Effect for Space BG
    const spaceBg = document.getElementById('space-bg');
    if (spaceBg) {
      const x = (window.innerWidth - targetX * 2) / 100;
      const y = (window.innerHeight - targetY * 2) / 100;
      spaceBg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
    }
  });

  // Animation Loop for Circle
  function updateCursor() {
    if (cursorCircle) {
      currentXCircle += (targetX - currentXCircle) * circleSmoothing;
      currentYCircle += (targetY - currentYCircle) * circleSmoothing;
      cursorCircle.style.left = `${currentXCircle - 20}px`; // Center offset
      cursorCircle.style.top = `${currentYCircle - 20}px`;
    }
    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Hover Effects
  const interactiveElements = document.querySelectorAll('a, button, .mission-card, .timeline-content');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hover-active'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hover-active'));
  });

  // === 4. ENTER PORTFOLIO TRANSITION ===
  const enterBtn = document.getElementById('enter-btn');
  const landingScreen = document.getElementById('landing-screen');
  const dashboardUI = document.getElementById('dashboard-ui');

  if (enterBtn) {
    enterBtn.addEventListener('click', () => {
      // 1. Play Sound (Simulated)
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(100, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(600, audioCtx.currentTime + 0.5);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);

      // 2. Visual Animation
      enterBtn.innerHTML = "ACCESS GRANTED";
      enterBtn.style.color = "#00ff00";
      enterBtn.style.borderColor = "#00ff00";
      
      landingScreen.style.transform = "scale(3)";
      landingScreen.style.opacity = "0";

      setTimeout(() => {
        landingScreen.style.display = 'none';
        dashboardUI.style.display = 'block';
        
        // Fade in dashboard
        setTimeout(() => {
          dashboardUI.style.opacity = '1';
        }, 100);
      }, 800);
    });
  }

  // === 5. 3D TILT EFFECT FOR CARDS ===
  document.querySelectorAll('.tilt-card, .tilt-card-small').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
    });
  });

});