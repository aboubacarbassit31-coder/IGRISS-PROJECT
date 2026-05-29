const searchInput = document.getElementById('fileSearch');
const folders = document.querySelectorAll('.folder-card');

searchInput.addEventListener('input', (e) => {
    const searchValue = e.target.value.toLowerCase();

    folders.forEach(folder => {
        const folderName = folder.getAttribute('data-name').toLowerCase();
        
        if (folderName.includes(searchValue)) {
            folder.style.display = 'block';
        } else {
            folder.style.display = 'none';
        }
    });
});

folders.forEach(folder => {
    folder.addEventListener('click', () => {
        const name = folder.querySelector('h3').innerText;
        alert('Ouverture du dossier : ' + name);
    });
});