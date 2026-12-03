function filterProjects(category , button) {
    document.getElementById('grid').className = 'row filter-' + category;
    document.querySelector('#filters .active').classList.remove('active');
    button.classList.add('active');
}

function showDetails(button) {
    const project = button.parentElement;
    document.getElementById('modalTitle').textContent =
    project.querySelector('h5').textContent;
    document.getElementById('modalImg').src = project.querySelector('img').src;
    document.getElementById('modalDesc').textContent = button.dataset.desc;
}

const themeBtn = document.getElementById('themeBtn');

function applyTheme(dark) {
    document.body.classList.toggle('dark', dark);
    themeBtn.textContent = dark ? 'Light' : "Dark";
}

applyTheme(localStorage.getItem('theme') === 'dark');

themeBtn.addEventListener('click', function () {
    const dark = !document.body.classList.contains('dark');
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
});
const MY_EMAIL = 'your.email@example.com';
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');

document.getElementById('year').textContent = new Date().getFullYear();