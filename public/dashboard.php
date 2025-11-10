<?php
session_start();
require 'db.php';

if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit;
}

$user_id = $_SESSION['user_id'];

// Обработка удаления заметки
if (isset($_GET['delete'])) {
    $note_id = $_GET['delete'];

    $stmt = $pdo->prepare("DELETE FROM notes WHERE id = ? AND user_id = ?");
    $stmt->execute([$note_id, $user_id]);

    header('Location: ' . $_SERVER['PHP_SELF']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $content = $_POST['content'];

    $stmt = $pdo->prepare("INSERT INTO notes (user_id, content) VALUES (?, ?)");
    $stmt->execute([$user_id, $content]);
}

$notes = $pdo->prepare("SELECT * FROM notes WHERE user_id = ? ORDER BY created_at DESC");
$notes->execute([$user_id]);
?>

<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Мои заметки</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>Мои заметки</h1>
    <form method="post">
        <textarea name="content" placeholder="Новая заметка"></textarea>
        <button type="submit">Добавить</button>
    </form>
    <ul>
        <?php foreach ($notes as $note): ?>
            <li>
                <?= htmlspecialchars($note['content']) ?> (<?= $note['created_at'] ?>)
                <a href="?delete=<?= $note['id'] ?>" style="color: red; text-decoration: none; margin-left: 10px;">Удалить</a>
            </li>
        <?php endforeach; ?>
    </ul>
    <a href="logout.php">Выйти</a>
</body>
</html>