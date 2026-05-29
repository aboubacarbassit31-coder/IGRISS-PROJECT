const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if(body.classList.contains('dark-mode')) {
        themeBtn.innerHTML = '<i class="fas fa-sun"></i> Mode Clair';
    } else {
        themeBtn.innerHTML = '<i class="fas fa-moon"></i> Mode Sombre';
    }
});