// CPF
function mascaraCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
    cpf = cpf.replace(/(\d{3})(\d)/, '$1.$2');
    cpf = cpf.replace(/(\d{3})(\d{2})$/, '$1-$2');
    return cpf;
}

//  telefone
function mascaraTelefone(tel) {
    tel = tel.replace(/\D/g, '');
    tel = tel.replace(/(\d{2})(\d)/, '($1) $2');
    tel = tel.replace(/(\d{4})(\d)/, '$1-$2');
    return tel;
}

// Validar CPF
function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    
    if (cpf.length !== 11) return false;
    
    
    if (/^(\d)\1{10}$/.test(cpf)) return false;
    
    let soma = 0;
    let resto;
    
   
    for (let i = 1; i <= 9; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;
    
    soma = 0;
    
    
    for (let i = 1; i <= 10; i++) {
        soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;
    
    return true;
}

//  email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Mostrar mensagem
function mostrarMensagem(tipo, texto) {
    const container = document.querySelector('.voluntariado-container');
    const mensagemAnterior = document.querySelector('.message');
    
    if (mensagemAnterior) {
        mensagemAnterior.remove();
    }
    
    const mensagem = document.createElement('div');
    mensagem.className = `message ${tipo}`;
    mensagem.textContent = texto;
    
    container.insertBefore(mensagem, container.querySelector('.form-voluntariado'));
    
    setTimeout(() => {
        mensagem.remove();
    }, 5000);
}

// 
document.getElementById('formVoluntariado').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obter valores
    const cpf = document.getElementById('cpf').value;
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;
    const dataInscricao = document.getElementById('data_inscricao').value;
    
    // Validações
    if (!nome.trim()) {
        mostrarMensagem('error', '❌ Por favor, digite seu nome completo');
        return;
    }
    
    if (!validarCPF(cpf)) {
        mostrarMensagem('error', '❌ CPF inválido. Verifique e tente novamente');
        return;
    }
    
    if (!validarEmail(email)) {
        mostrarMensagem('error', '❌ Email inválido. Verifique e tente novamente');
        return;
    }
    
    if (!telefone.trim() || telefone.replace(/\D/g, '').length < 10) {
        mostrarMensagem('error', '❌ Telefone inválido. Verifique e tente novamente');
        return;
    }
    
    if (!dataInscricao) {
        mostrarMensagem('error', '❌ Por favor, selecione a data de inscrição');
        return;
    }
    
    
    enviarFormulario();
});

// Enviar formulário
function enviarFormulario() {
    const formData = new FormData(document.getElementById('formVoluntariado'));
    const dados = Object.fromEntries(formData);
    
    console.log('Dados do formulário:', dados);
    
    
    mostrarMensagem('success', '✅ Cadastro realizado com sucesso! Entraremos em contato em breve.');
    document.getElementById('formVoluntariado').reset();
}


document.getElementById('cpf').addEventListener('input', function(e) {
    e.target.value = mascaraCPF(e.target.value);
});

document.getElementById('telefone').addEventListener('input', function(e) {
    e.target.value = mascaraTelefone(e.target.value);
});


document.addEventListener('DOMContentLoaded', function() {
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('data_inscricao').value = hoje;
});
