document.addEventListener('DOMContentLoaded', function() {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light');
    }
    
    // Toggle sidebar on mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    // Função para abrir/fechar o menu
    function toggleSidebar() {
        sidebar.classList.toggle('active');
        document.body.classList.toggle('sidebar-open');
    }
    
    // Adiciona evento de clique no botão de toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation(); // Impede que o clique se propague para o documento
            toggleSidebar();
        });
    }
    
    // Fechar o menu ao clicar fora dele
    document.addEventListener('click', function(e) {
        // Verifica se o sidebar está aberto e se o clique não foi dentro do sidebar
        if (sidebar && sidebar.classList.contains('active') && 
            !sidebar.contains(e.target) && 
            e.target !== menuToggle && 
            !menuToggle.contains(e.target)) {
            toggleSidebar();
        }
    });
    
    // Impede que cliques dentro do sidebar fechem o menu
    if (sidebar) {
        sidebar.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // Botão para colapsar o sidebar em desktop
    const sidebarCollapseBtn = document.querySelector('.sidebar-collapse-btn');
    if (sidebarCollapseBtn) {
        sidebarCollapseBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.toggle('collapsed');
            this.querySelector('i').classList.toggle('fa-chevron-left');
            this.querySelector('i').classList.toggle('fa-chevron-right');
        });
    }
    
    // Theme toggle functionality
    const themeToggle = document.querySelector('.theme-toggle');
    const body = document.body;
    
    // Declare updateChartsForTheme as a no-op function if it's not already defined
    if (typeof updateChartsForTheme === 'undefined') {
        window.updateChartsForTheme = function() {
            // This function will be executed if updateChartsForTheme is not defined elsewhere
            console.warn('updateChartsForTheme function is not defined. Theme may not be applied to charts.');
        };
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.stopPropagation(); // Impede que o clique se propague para o documento
            body.classList.toggle('light');
            
            // Save theme preference to localStorage
            if (body.classList.contains('light')) {
                localStorage.setItem('theme', 'light');
                // Também salva na sessão do Django para persistência no servidor
                fetch('/set-theme/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify({ theme: 'light' })
                });
            } else {
                localStorage.setItem('theme', 'dark');
                // Também salva na sessão do Django para persistência no servidor
                fetch('/set-theme/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify({ theme: 'dark' })
                });
            }
            
            // Update charts for better visibility in current theme
            if (typeof updateChartsForTheme === 'function') {
                updateChartsForTheme();
            }
        });
    }
    
    // Função para obter o valor do cookie CSRF
    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }
});