const hearts = ['🤬','💔','😽','🖕','💘','💋'];
for (let i = 0; i < 18; i++) {
  const el = document.createElement('div');
  el.className = 'heart-bg';
  el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  el.style.left = Math.random() * 100 + 'vw';
  el.style.fontSize = (16 + Math.random() * 22) + 'px';
  el.style.animationDuration = (7 + Math.random() * 8) + 's';
  el.style.animationDelay = (Math.random() * 8) + 's';
  document.body.appendChild(el);
}

// Ответ на кнопку "Да"
function sayYes() {
  const ans = document.getElementById('answer');
  ans.textContent = 'Иди в попу 💘';
  ans.classList.add('show');

  // Прячем кнопку "Нет"
  document.getElementById('noBtn').style.display = 'none';

  firework();
}

// Фейерверк из сердечек
function firework() {
  for (let i = 0; i < 12; i++) {
    const h = document.createElement('div');
    h.textContent = '🖕';
    h.style.position = 'fixed';
    h.style.left = '50%';
    h.style.top = '55%';
    h.style.fontSize = '28px';
    h.style.pointerEvents = 'none';
    h.style.transition = 'transform 1.2s ease-out, opacity 1.2s';
    document.body.appendChild(h);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 120 + Math.random() * 160;
      h.style.transform = `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px) scale(0.3)`;
      h.style.opacity = '0';
    });
    setTimeout(() => h.remove(), 1300);
  }
}

// Убегающая кнопка "Нет" — просто прыгает при наведении
const noBtn = document.getElementById('noBtn');

noBtn.addEventListener('mouseover', () => {
  // Случайное смещение в пределах ±80px
  const dx = (Math.random() - 0.5) * 160;
  const dy = (Math.random() - 0.5) * 160;

  noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
});