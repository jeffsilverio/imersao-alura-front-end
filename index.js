const bodyEl = document.body;
const toggle = document.getElementById('theme-toggle');
const STORAGE_KEY = 'theme-choice';

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem(STORAGE_KEY);

function setTheme(theme) {
    bodyEl.classList.toggle('light-mode', theme === 'light');
    bodyEl.classList.toggle('dark-mode', theme === 'dark');
    toggle.textContent = theme === 'light' ? 'Modo Escuro' : 'Modo Claro';
    localStorage.setItem(STORAGE_KEY, theme);
}

function initTheme() {
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(theme);
}

toggle.addEventListener('click', () => {
    const current = bodyEl.classList.contains('light-mode') ? 'light' : 'dark';
    const next = current === 'light' ? 'dark' : 'light';
    setTheme(next);
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!savedTheme) {
        setTheme(e.matches ? 'dark' : 'light');
    }
});

// Salvar perfil ativo no localStorage ao clicar
document.querySelectorAll('.perfil').forEach(link => {
    link.addEventListener('click', (e) => {
        const img = link.querySelector('img');
        const name = link.querySelector('figcaption').textContent;
        localStorage.setItem('perfilAtivoNome', name);
        localStorage.setItem('perfilAtivoImagem', img.src);
    });
});

initTheme();