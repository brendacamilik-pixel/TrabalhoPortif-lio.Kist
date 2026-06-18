document.addEventListener("DOMContentLoaded", function() {
    const themeButton = document.getElementById("theme-toggle"); //Deixa as pessoas optarem por tema escuro ou claro no site

    themeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
    });

    const contactForm = document.getElementById("contact-form"); //Aqui é a simulação de envio do formaulário
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
    
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        if (nome === "" || email === "" || mensagem === "") {
            alert("Por favor, preencha todos os campos.");
            return; //Aqui vai interromper o envio, caso o usuário esqueça de algum dado
        }

        alert("Mensagem enviada com sucesso!"); //Aqui é a mensagem de confirmação de envio do formulário

        contactForm.reset();
    });
});