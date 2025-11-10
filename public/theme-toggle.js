// Получаем кнопку переключения темы
const themeToggle = document.getElementById('theme-toggle');

// Функция для переключения темы
function toggleTheme() {
    const body = document.body;
    const form = document.querySelector('form');
    const links = document.querySelectorAll('a');
    const textareas = document.querySelectorAll('textarea');
    const inputs = document.querySelectorAll('input');
    const buttons = document.querySelectorAll('button');

    // Если текущая тема светлая, переключаем на тёмную
    if (body.classList.contains('light-theme')) {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        form.classList.remove('light-theme');
        form.classList.add('dark-theme');
        links.forEach(link => link.classList.remove('light-theme') && link.classList.add('dark-theme'));
        textareas.forEach(textarea => textarea.classList.remove('light-theme') && textarea.classList.add('dark-theme'));
        inputs.forEach(input => input.classList.remove('light-theme') && input.classList.add('dark-theme'));
        buttons.forEach(button => button.classList.remove('light-theme') && button.classList.add('dark-theme'));
    } else {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        form.classList.remove('dark-theme');
        form.classList.add('light-theme');
        links.forEach(link => link.classList.remove('dark-theme') && link.classList.add('light-theme'));
        textareas.forEach(textarea => textarea.classList.remove('dark-theme') && textarea.classList.add('light-theme'));
        inputs.forEach(input => input.classList.remove('dark-theme') && input.classList.add('light-theme'));
        buttons.forEach(button => button.classList.remove('dark-theme') && button.classList.add('light-theme'));
    }

    // Сохраняем выбранную тему в localStorage
    localStorage.setItem('theme', body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Проверяем сохранённую тему при загрузке страницы
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    document.body.classList.remove('light-theme');
} else {
    document.body.classList.add('light-theme');
    document.body.classList.remove('dark-theme');
}

// Добавляем обработчик на кнопку
themeToggle.addEventListener('click', toggleTheme);