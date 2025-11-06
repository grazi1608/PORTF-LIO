function typeWrite(elemento){
    const textoArray = elemento.innerHTML.split('');
    elemento.innerHTML = ' ';
    textoArray.forEach(function(letra, i){   
      
    setTimeout(function(){
        elemento.innerHTML += letra;
    }, 75 * i)

  });
}
const titulo = document.querySelector('.apresentacao');
const hello = document.querySelector('.hello');
typeWrite(titulo);
typeWrite(hello);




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


	
