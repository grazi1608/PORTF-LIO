
const telefoneInput = document.getElementById("telefone");

telefoneInput.addEventListener("input", function (e) {
let valor = e.target.value.replace(/\D/g, ""); 
if (valor.length > 11) valor = valor.slice(0, 11);
if (valor.length > 6) {
valor = valor.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
} else if (valor.length > 2) {
valor = valor.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
} else if (valor.length > 0) {
valor = valor.replace(/^(\d*)/, "($1");
}

e.target.value = valor;
});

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

const nomeInput = document.getElementById("nome");

nomeInput.addEventListener("input", function (e) {
let valor = e.target.value;
valor = valor.charAt(0).toUpperCase() + valor.slice(1).toLowerCase();

e.target.value = valor;
});




