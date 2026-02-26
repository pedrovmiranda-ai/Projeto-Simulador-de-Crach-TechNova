const inputNome = document.getElementById('nome');
const inputCargo = document.getElementById('cargo');
const inputDepto = document.getElementById('departamento');

const displayNome = document.getElementById('badge-nome');
const displayCargo = document.getElementById('badge-cargo');
const displayDepto = document.getElementById('badge-departamento');
const cracha = document.getElementById('badge');
const btnGerar = document.getElementById('btn-gerar');


btnGerar.addEventListener('click', function() {
    
    const nome = inputNome.value;
    const cargo = inputCargo.value;
    const depto = inputDepto.value;

 
    displayNome.textContent = nome;
    displayCargo.textContent = cargo;
    displayDepto.textContent = depto;

   
    cracha.style.borderColor = "green";

    if (depto === "Design") {
        cracha.style.backgroundColor = "purple";
        cracha.style.color = "white"; 
    } else if (depto === "Desenvolvimento") {
        cracha.style.backgroundColor = "blue";
        cracha.style.color = "white";
    } else {
        cracha.style.backgroundColor = "white";
        cracha.style.color = "black";
    }
});