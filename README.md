<div align="center">

# SimpleNotes | Приложение для заметок на PHP
*Это учебный проект, созданный во время обучения в университете.*

</div>

## 📋 О проекте
SimpleNotes – простое веб-приложение для управления личными заметками, реализующее базовые функции:
- **Аутентификация**: Регистрация и вход пользователей
- **Управление заметками**: Создание, просмотр и удаление текстовых заметок
- **Интерфейс**: Адаптивный дизайн + переключение светлой/тёмной темы
- **Безопасность**: Хэширование паролей, защита от SQL-инъекций и XSS

## 🛠 Технологии
- **Backend**: PHP, MySQL
- **Frontend**: HTML, CSS, JavaScript
- **Безопасность**: Prepared Statements, password_hash(), htmlspecialchars()

## 📁 Структура
```bash
├── .osp/
│   └── project.ini
├── public/
│   ├── dashboard.php
│   ├── db.php
│   ├── index.php
│   ├── logout.php
│   ├── register.php
│   ├── styles.css
│   └── theme-toggle.js
├── LICENSE.txt
└── README.md
```

## 🚀 Установка, настройка и запуск
1. Клонируйте репозиторий: `git clone https://github.com/blankmori/SimpleNotes.git`
2. Настройка базы данных:
    - Создайте базу данных MySQL с названием `notes_app` (или измените настройки в `db.php`).
    - Выполните в ней следующий SQL-запрос для создания таблиц:
        ```sql
        CREATE TABLE users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE notes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            content TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );
        ```
3. Настройка подключения к БД:
    - Отредактируйте файл public/db.php, указав актуальные хост, имя пользователя и пароль для вашего MySQL-сервера.
4. Запуск:
    - Разместите папку public в корне вашего веб-сервера (например, в htdocs для OpenServer или XAMPP).
    - Откройте в браузере соответствующую директорию (например, `http://localhost/SimpleNotes/public/`).

## ⚠️ Ограничения
- Отсутствует функционал редактирования существующих заметок.
- Нет проверки сложности пароля и уникальности имени пользователя при регистрации.
- При добавлении заметки отсутствует защита от повторной отправки формы (рекомендуется использовать паттерн PRG).
- Удаление заметки происходит без подтверждения.
- Функционал переключения темы требует дополнительной настройки (добавления скрипта и CSS-стилей в HTML).

## 🎯 Цели проекта
Этот проект был создан для изучения:
- Основов PHP и работы с MySQL
- Систем аутентификации и сессий
- Принципов веб-безопасности
- Верстки адаптивных интерфейсов

## 📄 Лицензия
MIT License. Полный текст доступен в файле [LICENSE](https://github.com/blankmori/SimpleNotes/blob/main/LICENSE.txt).