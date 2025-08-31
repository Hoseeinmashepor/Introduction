const card = document.getElementById('profileCard');
const shine = card.querySelector('.shine');

card.addEventListener('mousemove', (e) => {
  const cardRect = card.getBoundingClientRect();
  const x = e.clientX - cardRect.left;
  const y = e.clientY - cardRect.top;

  const centerX = cardRect.width / 2;
  const centerY = cardRect.height / 2;

  const rotateX = ((y - centerY) / centerY) * 15;
  const rotateY = ((x - centerX) / centerX) * 15;

  card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

  shine.style.setProperty('--x', `${x}px`);
  shine.style.setProperty('--y', `${y}px`);
});

card.addEventListener('mouseleave', () => {
  card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  card.style.transition = 'transform 0.5s ease';
});

card.addEventListener('mouseenter', () => {
  card.style.transition = 'none';
});

/* برای موبایل: لمس هم مثل حرکت موس عمل کنه */
card.addEventListener('touchmove', (e) => {
  const touch = e.touches[0];
  const cardRect = card.getBoundingClientRect();
  const x = touch.clientX - cardRect.left;
  const y = touch.clientY - cardRect.top;

  const centerX = cardRect.width / 2;
  const centerY = cardRect.height / 2;

  const rotateX = ((y - centerY) / centerY) * 15;
  const rotateY = ((x - centerX) / centerX) * 15;

  card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

  shine.style.setProperty('--x', `${x}px`);
  shine.style.setProperty('--y', `${y}px`);
});
