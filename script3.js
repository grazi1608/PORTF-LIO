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

const imagens = document.querySelectorAll('#skills img');

imagens.forEach(img => {
img.addEventListener('mouseenter', () => {
imagens.forEach(i => i.classList.add('aumentar'));
});

img.addEventListener('mouseleave', () => {
imagens.forEach(i => i.classList.remove('aumentar'));
});
});
