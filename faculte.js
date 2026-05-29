const btnFacultes = document.querySelector('a[href="facultes.html"]');

if (btnFacultes) {
    btnFacultes.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = "facultes.html";
    });
}