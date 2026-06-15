// MENU RESPONSIVO (MOBILE)
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Alterna o ícone entre barras e 'X' fechando
    const icon = mobileMenu.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Fechar o menu ao clicar em qualquer link (Melhoria de UX no Mobile)
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenu.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});


// ENVIO DO FORMULÁRIO DE CONTATO (SIMULAÇÃO)
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede a página de recarregar
    
    // Captura os valores dos inputs
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Aqui você integraria com algum serviço de e-mail (Ex: EmailJS, Formspree)
    // Por enquanto, mostraremos um feedback elegante na tela
    alert(`Obrigado pelo contato, ${name}! Nossa equipe do Escritório Novaes responderá em breve no e-mail: ${email}.`);
    
    // Limpa o formulário
    contactForm.reset();
});