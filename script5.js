const toggle = document.getElementById('toggle-dark-mode');
const body = document.body;

// Verifica se o usuário já escolheu um tema
if (localStorage.getItem('theme') === 'dark') {
body.classList.add('dark-mode');
toggle.checked = true;
}

// Quando clicar no botão, alterna o tema
toggle.addEventListener('change', () => {
body.classList.toggle('dark-mode');
const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
localStorage.setItem('theme', theme);
});

window.addEventListener('load', () => {
const caixas = document.querySelectorAll('#email, #telefone, #linkedin, #github');
caixas.forEach((caixa, i) => {
caixa.style.opacity = '0';
caixa.style.transform = 'translateY(40px)';
caixa.style.transition = `opacity 0.8s ease ${i * 0.3}s, transform 0.8s ease ${i * 0.3}s`;
setTimeout(() => {
caixa.style.opacity = '1';
caixa.style.transform = 'translateY(0)';
}, 100);
});
});

const blocos = document.querySelectorAll('#email, #telefone, #linkedin, #github');
blocos.forEach(bloco => {
bloco.addEventListener('mouseenter', () => {
bloco.style.transform = 'translateY(-8px) scale(1.02)';
bloco.style.transition = 'transform 0.3s ease';
bloco.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
});
bloco.addEventListener('mouseleave', () => {
bloco.style.transform = 'translateY(0) scale(1)';
bloco.style.boxShadow = 'none';
});
});

