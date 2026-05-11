// Captura o formulário de contato
const formulario = document.getElementById("form-contato");
const mensagemRetorno = document.getElementById("mensagem-retorno");

// Captura os elementos do menu responsivo
const btnMenu = document.getElementById("btn-menu");
const listaMenu = document.getElementById("lista-menu");

// Captura o botão de tema claro/escuro
const btnTema = document.getElementById("btn-tema");

// Função para abrir e fechar o menu em telas menores
btnMenu.addEventListener("click", function () {
    listaMenu.classList.toggle("ativo");
});

// Função para validar formato de e-mail
function validarEmail(email) {
    const padrao = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return padrao.test(email);
}

// Validação do formulário e simulação de envio
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Verifica se todos os campos foram preenchidos
    if (nome === "" || email === "" || mensagem === "") {
        mensagemRetorno.textContent = "Por favor, preencha todos os campos.";
        mensagemRetorno.style.color = "red";
        return;
    }

    // Verifica se o e-mail tem formato válido
    if (!validarEmail(email)) {
        mensagemRetorno.textContent = "Por favor, informe um e-mail válido.";
        mensagemRetorno.style.color = "red";
        return;
    }

    // Simula o envio da mensagem
    mensagemRetorno.textContent = "Mensagem enviada com sucesso!";
    mensagemRetorno.style.color = "green";

    // Limpa os campos após o envio
    formulario.reset();
});

// Função para alternar entre tema claro e escuro
btnTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-escuro");

    if (document.body.classList.contains("tema-escuro")) {
        btnTema.textContent = "☀️ Modo claro";
    } else {
        btnTema.textContent = "🌙 Modo escuro";
    }
});
