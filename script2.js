const toggle = document.getElementById('toggle-dark-mode');
const body = document.body;


if (localStorage.getItem('theme') === 'dark') {
body.classList.add('dark-mode');
toggle.checked = true;
}


toggle.addEventListener('change', () => {
body.classList.toggle('dark-mode');
const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
localStorage.setItem('theme', theme);
});

const img = document.getElementById('portifolioeu');
let pos = 0;
let direction = 1;

function animar() {
pos += direction * 0.3; 
if (pos > 10 || pos < -10) direction *= -1; 
img.style.transform = `translateY(${pos}px)`;
requestAnimationFrame(animar);
}

animar();