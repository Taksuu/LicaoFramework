document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const message = document.getElementById('message');
    
    if (nome && email && senha) {
        message.textContent = 'Usuário cadastrado com sucesso!';
        message.className = 'success';
        message.style.display = 'block';
        
        this.reset();
        
        setTimeout(() => {
            message.style.display = 'none';
        }, 3000);
    } else {
        message.textContent = 'Por favor, preencha todos os campos.';
        message.className = 'error';
        message.style.display = 'block';
    }
});