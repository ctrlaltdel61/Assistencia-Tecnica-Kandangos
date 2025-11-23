// ============================================
// Sistema de Agendamento de Visitas Técnicas
// ============================================

// Estado da aplicação
const state = {
    clientes: JSON.parse(localStorage.getItem('clientes')) || [],
    agendamentos: JSON.parse(localStorage.getItem('agendamentos')) || [],
    favoritos: JSON.parse(localStorage.getItem('favoritos')) || [],
    theme: localStorage.getItem('theme') || 'light'
};

// ============================================
// Inicialização
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSmoothScroll();
    initMenuToggle();
    initScrollToTop();
    initForms();
    initSearch();
    initIntersectionObserver();
    initImageErrorHandling();
    loadClientes();
    loadAgendamentos();
    populateClienteSelect();
});

// ============================================
// Tema Escuro/Claro
// ============================================
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Aplicar tema salvo
    if (state.theme === 'dark') {
        body.setAttribute('data-theme', 'dark');
        themeToggle.querySelector('.theme-icon').textContent = '☀️';
    }
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        state.theme = newTheme;
        localStorage.setItem('theme', newTheme);
        
        themeToggle.querySelector('.theme-icon').textContent = newTheme === 'dark' ? '☀️' : '🌙';
        
        // Microinteração
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 300);
    });
}

// ============================================
// Smooth Scroll
// ============================================
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Fechar menu mobile se estiver aberto
                    const navMenu = document.getElementById('navMenu');
                    const menuToggle = document.getElementById('menuToggle');
                    if (navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                        menuToggle.setAttribute('aria-expanded', 'false');
                    }
                }
            }
        });
    });
}

// ============================================
// Menu Toggle (Mobile)
// ============================================
function initMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        
        // Animação do hamburger
        menuToggle.classList.toggle('active');
    });
}

// ============================================
// Scroll to Top
// ============================================
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// Intersection Observer (Animações)
// ============================================
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const elementsToAnimate = document.querySelectorAll(
        '.feature-card, .servico-card, .galeria-item, .form-container, .video-container, .audio-container'
    );
    
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// Formulários
// ============================================
function initForms() {
    // Formulário de Cliente
    const clienteForm = document.getElementById('clienteForm');
    clienteForm.addEventListener('submit', handleClienteSubmit);
    
    // Formulário de Agendamento
    const agendamentoForm = document.getElementById('agendamentoForm');
    agendamentoForm.addEventListener('submit', handleAgendamentoSubmit);
    
    // Formulário de Contato
    const contatoForm = document.getElementById('contatoForm');
    contatoForm.addEventListener('submit', handleContatoSubmit);
    
    // Validação em tempo real
    setupRealTimeValidation();
}

function setupRealTimeValidation() {
    // Validação de nome
    const nomeInputs = document.querySelectorAll('input[name="nome"]');
    nomeInputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input, {
            minLength: 3,
            required: true
        }));
    });
    
    // Validação de email
    const emailInputs = document.querySelectorAll('input[type="email"]');
    emailInputs.forEach(input => {
        input.addEventListener('blur', () => validateEmail(input));
    });
    
    // Validação de telefone
    const telefoneInput = document.getElementById('telefoneCliente');
    if (telefoneInput) {
        telefoneInput.addEventListener('input', formatTelefone);
        telefoneInput.addEventListener('blur', () => validateField(telefoneInput, {
            pattern: /^[0-9]{10,11}$/,
            required: true
        }));
    }
}

function validateField(field, options = {}) {
    const errorId = field.id + 'Error';
    const errorElement = document.getElementById(errorId);
    let isValid = true;
    let errorMessage = '';
    
    // Validação de campo obrigatório
    if (options.required && !field.value.trim()) {
        isValid = false;
        errorMessage = 'Este campo é obrigatório.';
    }
    
    // Validação de comprimento mínimo
    if (options.minLength && field.value.length < options.minLength) {
        isValid = false;
        errorMessage = `Este campo deve ter pelo menos ${options.minLength} caracteres.`;
    }
    
    // Validação de padrão
    if (options.pattern && field.value && !options.pattern.test(field.value.replace(/\D/g, ''))) {
        isValid = false;
        errorMessage = 'Formato inválido.';
    }
    
    // Exibir erro
    if (errorElement) {
        errorElement.textContent = errorMessage;
        if (isValid) {
            field.setCustomValidity('');
            field.style.borderColor = '';
        } else {
            field.setCustomValidity(errorMessage);
            field.style.borderColor = '#ef4444';
        }
    }
    
    return isValid;
}

function validateEmail(emailInput) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errorId = emailInput.id + 'Error';
    const errorElement = document.getElementById(errorId);
    
    if (!emailInput.value.trim()) {
        if (errorElement) errorElement.textContent = 'Este campo é obrigatório.';
        emailInput.setCustomValidity('Este campo é obrigatório.');
        emailInput.style.borderColor = '#ef4444';
        return false;
    }
    
    if (!emailRegex.test(emailInput.value)) {
        if (errorElement) errorElement.textContent = 'E-mail inválido.';
        emailInput.setCustomValidity('E-mail inválido.');
        emailInput.style.borderColor = '#ef4444';
        return false;
    }
    
    if (errorElement) errorElement.textContent = '';
    emailInput.setCustomValidity('');
    emailInput.style.borderColor = '';
    return true;
}

function formatTelefone(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length <= 11) {
        if (value.length <= 10) {
            value = value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
        } else {
            value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
        }
        input.value = value;
    }
}

function handleClienteSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const cliente = {
        id: Date.now().toString(),
        nome: formData.get('nome').trim(),
        email: formData.get('email').trim(),
        telefone: formData.get('telefone').replace(/\D/g, ''),
        empresa: formData.get('empresa').trim(),
        endereco: formData.get('endereco').trim(),
        cidade: formData.get('cidade').trim(),
        dataCadastro: new Date().toISOString()
    };
    
    // Validação
    if (!validateField(document.getElementById('nomeCliente'), { minLength: 3, required: true })) return;
    if (!validateEmail(document.getElementById('emailCliente'))) return;
    if (!validateField(document.getElementById('telefoneCliente'), { pattern: /^[0-9]{10,11}$/, required: true })) return;
    
    // Adicionar cliente
    state.clientes.push(cliente);
    saveClientes();
    
    // Limpar formulário
    e.target.reset();
    clearFormErrors('clienteForm');
    
    // Recarregar lista e select
    loadClientes();
    populateClienteSelect();
    
    // Feedback visual
    showNotification('Cliente cadastrado com sucesso!', 'success');
    
    // Microinteração
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        submitBtn.style.transform = '';
    }, 150);
}

function handleAgendamentoSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const clienteId = formData.get('cliente');
    
    if (!clienteId) {
        showNotification('Selecione um cliente.', 'error');
        return;
    }
    
    const agendamento = {
        id: Date.now().toString(),
        clienteId: clienteId,
        clienteNome: state.clientes.find(c => c.id === clienteId)?.nome || 'Cliente não encontrado',
        data: formData.get('data'),
        hora: formData.get('hora'),
        tipoServico: formData.get('tipoServico'),
        descricao: formData.get('descricao').trim(),
        dataCriacao: new Date().toISOString()
    };
    
    // Validação
    if (!agendamento.data || !agendamento.hora || !agendamento.tipoServico) {
        showNotification('Preencha todos os campos obrigatórios.', 'error');
        return;
    }
    
    // Validar data não pode ser no passado
    const dataAgendamento = new Date(agendamento.data + 'T' + agendamento.hora);
    if (dataAgendamento < new Date()) {
        showNotification('A data do agendamento não pode ser no passado.', 'error');
        return;
    }
    
    // Adicionar agendamento
    state.agendamentos.push(agendamento);
    saveAgendamentos();
    
    // Limpar formulário
    e.target.reset();
    clearFormErrors('agendamentoForm');
    
    // Recarregar lista
    loadAgendamentos();
    
    // Feedback visual
    showNotification('Agendamento criado com sucesso!', 'success');
}

function handleContatoSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    
    // Validação
    if (!validateField(document.getElementById('nomeContato'), { minLength: 3, required: true })) return;
    if (!validateEmail(document.getElementById('emailContato'))) return;
    if (!validateField(document.getElementById('assuntoContato'), { required: true })) return;
    if (!validateField(document.getElementById('mensagemContato'), { minLength: 10, required: true })) return;
    
    // Simular envio (em produção, enviaria para servidor)
    showNotification('Mensagem enviada com sucesso!', 'success');
    
    // Limpar formulário
    e.target.reset();
    clearFormErrors('contatoForm');
}

function clearFormErrors(formId) {
    const form = document.getElementById(formId);
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
    });
    
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.style.borderColor = '';
        input.setCustomValidity('');
    });
}

// ============================================
// Busca
// ============================================
function initSearch() {
    const searchAgendamentos = document.getElementById('searchAgendamentos');
    const searchClientes = document.getElementById('searchClientes');
    
    if (searchAgendamentos) {
        searchAgendamentos.addEventListener('input', (e) => {
            searchAgendamentos(e.target.value);
        });
    }
    
    if (searchClientes) {
        searchClientes.addEventListener('input', (e) => {
            searchClientes(e.target.value);
        });
    }
}

function searchAgendamentos(query) {
    const container = document.getElementById('agendamentosContainer');
    const agendamentos = state.agendamentos;
    
    if (!query.trim()) {
        renderAgendamentos(agendamentos);
        return;
    }
    
    const filtered = agendamentos.filter(ag => {
        const searchTerm = query.toLowerCase();
        return (
            ag.clienteNome.toLowerCase().includes(searchTerm) ||
            ag.tipoServico.toLowerCase().includes(searchTerm) ||
            ag.descricao.toLowerCase().includes(searchTerm) ||
            ag.data.includes(searchTerm)
        );
    });
    
    renderAgendamentos(filtered);
}

function searchClientes(query) {
    const container = document.getElementById('clientesContainer');
    const clientes = state.clientes;
    
    if (!query.trim()) {
        renderClientes(clientes);
        return;
    }
    
    const filtered = clientes.filter(cliente => {
        const searchTerm = query.toLowerCase();
        return (
            cliente.nome.toLowerCase().includes(searchTerm) ||
            cliente.email.toLowerCase().includes(searchTerm) ||
            cliente.empresa.toLowerCase().includes(searchTerm) ||
            cliente.cidade.toLowerCase().includes(searchTerm)
        );
    });
    
    renderClientes(filtered);
}

// ============================================
// Favoritos (localStorage)
// ============================================
function toggleFavorito(clienteId) {
    const index = state.favoritos.indexOf(clienteId);
    
    if (index > -1) {
        state.favoritos.splice(index, 1);
    } else {
        state.favoritos.push(clienteId);
    }
    
    localStorage.setItem('favoritos', JSON.stringify(state.favoritos));
    loadClientes();
    populateClienteSelect();
}

function isFavorito(clienteId) {
    return state.favoritos.includes(clienteId);
}

// ============================================
// CRUD - Clientes
// ============================================
function saveClientes() {
    localStorage.setItem('clientes', JSON.stringify(state.clientes));
}

function loadClientes() {
    const container = document.getElementById('clientesContainer');
    if (!container) return;
    
    if (state.clientes.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); grid-column: 1 / -1;">Nenhum cliente cadastrado ainda.</p>';
        return;
    }
    
    renderClientes(state.clientes);
}

function renderClientes(clientes) {
    const container = document.getElementById('clientesContainer');
    if (!container) return;
    
    container.innerHTML = clientes.map(cliente => {
        const favorito = isFavorito(cliente.id);
        return `
            <div class="card" data-id="${cliente.id}">
                <div class="card-header">
                    <div>
                        <h4 class="card-title">${escapeHtml(cliente.nome)}</h4>
                        ${favorito ? '<span style="color: var(--accent-color);">⭐ Favorito</span>' : ''}
                    </div>
                    <div class="card-actions">
                        <button class="btn-icon btn-favorite" 
                                onclick="toggleFavorito('${cliente.id}')" 
                                aria-label="${favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">
                            ${favorito ? '⭐' : '☆'}
                        </button>
                        <button class="btn-icon btn-delete" 
                                onclick="deleteCliente('${cliente.id}')" 
                                aria-label="Excluir cliente">
                            🗑️
                        </button>
                    </div>
                </div>
                <div class="card-info">
                    <strong>E-mail:</strong> ${escapeHtml(cliente.email)}
                </div>
                <div class="card-info">
                    <strong>Telefone:</strong> ${formatTelefoneDisplay(cliente.telefone)}
                </div>
                ${cliente.empresa ? `<div class="card-info"><strong>Empresa:</strong> ${escapeHtml(cliente.empresa)}</div>` : ''}
                ${cliente.cidade ? `<div class="card-info"><strong>Cidade:</strong> ${escapeHtml(cliente.cidade)}</div>` : ''}
            </div>
        `;
    }).join('');
}

function deleteCliente(id) {
    if (confirm('Tem certeza que deseja excluir este cliente?')) {
        state.clientes = state.clientes.filter(c => c.id !== id);
        state.agendamentos = state.agendamentos.filter(a => a.clienteId !== id);
        state.favoritos = state.favoritos.filter(f => f !== id);
        
        saveClientes();
        saveAgendamentos();
        localStorage.setItem('favoritos', JSON.stringify(state.favoritos));
        
        loadClientes();
        loadAgendamentos();
        populateClienteSelect();
        
        showNotification('Cliente excluído com sucesso!', 'success');
    }
}

function populateClienteSelect() {
    const select = document.getElementById('clienteSelect');
    if (!select) return;
    
    // Ordenar: favoritos primeiro
    const sortedClientes = [...state.clientes].sort((a, b) => {
        const aFav = isFavorito(a.id);
        const bFav = isFavorito(b.id);
        if (aFav && !bFav) return -1;
        if (!aFav && bFav) return 1;
        return a.nome.localeCompare(b.nome);
    });
    
    select.innerHTML = '<option value="">Selecione um cliente</option>' +
        sortedClientes.map(cliente => {
            const favorito = isFavorito(cliente.id);
            return `<option value="${cliente.id}">${favorito ? '⭐ ' : ''}${escapeHtml(cliente.nome)}</option>`;
        }).join('');
}

// ============================================
// CRUD - Agendamentos
// ============================================
function saveAgendamentos() {
    localStorage.setItem('agendamentos', JSON.stringify(state.agendamentos));
}

function loadAgendamentos() {
    const container = document.getElementById('agendamentosContainer');
    if (!container) return;
    
    if (state.agendamentos.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); grid-column: 1 / -1;">Nenhum agendamento registrado ainda.</p>';
        return;
    }
    
    // Ordenar por data
    const sorted = [...state.agendamentos].sort((a, b) => {
        const dateA = new Date(a.data + 'T' + a.hora);
        const dateB = new Date(b.data + 'T' + b.hora);
        return dateA - dateB;
    });
    
    renderAgendamentos(sorted);
}

function renderAgendamentos(agendamentos) {
    const container = document.getElementById('agendamentosContainer');
    if (!container) return;
    
    if (agendamentos.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-light); grid-column: 1 / -1;">Nenhum agendamento encontrado.</p>';
        return;
    }
    
    container.innerHTML = agendamentos.map(ag => {
        const dataFormatada = formatDate(ag.data);
        const horaFormatada = formatTime(ag.hora);
        const tipoServicoLabels = {
            manutencao: 'Manutenção Preventiva',
            reparo: 'Reparo Corretivo',
            instalacao: 'Instalação',
            vistoria: 'Vistoria Técnica',
            consultoria: 'Consultoria'
        };
        
        return `
            <div class="card" data-id="${ag.id}">
                <div class="card-header">
                    <h4 class="card-title">${escapeHtml(ag.clienteNome)}</h4>
                    <button class="btn-icon btn-delete" 
                            onclick="deleteAgendamento('${ag.id}')" 
                            aria-label="Excluir agendamento">
                        🗑️
                    </button>
                </div>
                <div class="card-info">
                    <strong>Data:</strong> ${dataFormatada}
                </div>
                <div class="card-info">
                    <strong>Hora:</strong> ${horaFormatada}
                </div>
                <div class="card-info">
                    <strong>Tipo de Serviço:</strong> ${tipoServicoLabels[ag.tipoServico] || ag.tipoServico}
                </div>
                ${ag.descricao ? `<div class="card-info"><strong>Descrição:</strong> ${escapeHtml(ag.descricao)}</div>` : ''}
            </div>
        `;
    }).join('');
}

function deleteAgendamento(id) {
    if (confirm('Tem certeza que deseja excluir este agendamento?')) {
        state.agendamentos = state.agendamentos.filter(a => a.id !== id);
        saveAgendamentos();
        loadAgendamentos();
        showNotification('Agendamento excluído com sucesso!', 'success');
    }
}

// ============================================
// Utilitários
// ============================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatTelefoneDisplay(telefone) {
    const numbers = telefone.replace(/\D/g, '');
    if (numbers.length === 10) {
        return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    } else if (numbers.length === 11) {
        return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    return telefone;
}

function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('pt-BR');
}

function formatTime(timeString) {
    return timeString.substring(0, 5);
}

function showNotification(message, type = 'info') {
    // Remover notificação existente
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Adicionar estilos de animação para notificações
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Tratamento de Erro de Imagens
// ============================================
function initImageErrorHandling() {
    const images = document.querySelectorAll('img');
    
    // URLs alternativas para cada imagem
    const imageFallbacks = {
        'photo-1581091226825-a6a2a5aee158': [
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://picsum.photos/400/300?random=1'
        ],
        'photo-1558618047-3c8c76ca7d13': [
            'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://picsum.photos/400/300?random=2'
        ],
        'photo-1518770660439-4636190af475': [
            'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://picsum.photos/400/300?random=3'
        ],
        'photo-1558618666-fcd25c85cd64': [
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://picsum.photos/400/300?random=4'
        ],
        'photo-1581092160562-40aa926e5c68': [
            'https://images.unsplash.com/photo-1581092160562-40aa926e5c68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://picsum.photos/400/300?random=5'
        ],
        'photo-1521737604893-d14cc237f11d': [
            'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://picsum.photos/400/300?random=6'
        ],
        'photo-1551434678-e076c223a692': [
            'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
            'https://picsum.photos/800/600?random=7'
        ]
    };
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Tentar URL alternativa
            const currentSrc = this.src;
            const photoId = currentSrc.match(/photo-([\w-]+)/)?.[0];
            
            if (photoId && imageFallbacks[photoId] && !this.dataset.fallbackTried) {
                this.dataset.fallbackTried = 'true';
                const fallbackUrl = imageFallbacks[photoId][1];
                this.src = fallbackUrl;
                return;
            }
            
            // Se todas as URLs falharam, mostrar placeholder
            if (!this.dataset.placeholderShown) {
                this.dataset.placeholderShown = 'true';
                this.style.display = 'none';
                const placeholder = this.nextElementSibling;
                if (placeholder && placeholder.classList.contains('galeria-placeholder')) {
                    placeholder.style.display = 'flex';
                }
            }
        });
    });
}

// Expor funções globalmente para uso em onclick
window.toggleFavorito = toggleFavorito;
window.deleteCliente = deleteCliente;
window.deleteAgendamento = deleteAgendamento;

