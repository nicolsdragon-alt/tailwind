// 1. CONFIGURAÇÃO DO TAILWIND
tailwind.config = {
    theme: {
        extend: {
            keyframes: {
                loading: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(200%)' }
                }
            }
        }
    }
}

// 2. INICIALIZAÇÃO DO AOS (Efeitos de Scroll)
AOS.init({
    duration: 1000, 
    once: false,    
});

// 3. LÓGICA DA TELA DE ABERTURA (Versão Express)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader-screen');
    if (loader) {
        // Remove a barreira de cliques imediatamente e começa a subir
        loader.classList.add('-translate-y-full', 'opacity-0', 'pointer-events-none');
        
        // Destrói o elemento do HTML logo a seguir para libertar memória
        setTimeout(() => {
            loader.remove();
        }, 1000); // tempo da animação do Tailwind (duration-1000)
    }
});