document.querySelectorAll('.sidebar-menu a').forEach(link => {
    link.addEventListener('click', function(e) {
        const destination = this.getAttribute('href');

        if (destination !== "#" && destination !== "") {
            window.location.href = destination;
        }
    });
});