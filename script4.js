document.addEventListener("DOMContentLoaded", () => {
const toggle = document.getElementById("toggle-dark-mode");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
body.classList.add("dark-mode");
toggle.checked = true;
}

toggle.addEventListener("change", () => {
if (toggle.checked) {
body.classList.add("dark-mode");
localStorage.setItem("theme", "dark");
} else {
body.classList.remove("dark-mode");
localStorage.setItem("theme", "light");
}
});

const botoesAbrir = document.querySelectorAll(".abrir");
const botoesFechar = document.querySelectorAll(".fechar");
botoesAbrir.forEach((botao) => {
botao.addEventListener("click", () => {
const modalId = botao.dataset.modal;
const modal = document.getElementById(modalId);
if (modal) {
modal.showModal();
} else {
console.warn(`Modal não encontrado: ${modalId}`);
}
});
});

botoesFechar.forEach((botao) => {
botao.addEventListener("click", () => {
const dialog = botao.closest("dialog");
if (dialog) dialog.close();
});
});
});


