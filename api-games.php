<?php
// api/games.php
require __DIR__ . '/api-config.php';
$stmt = $pdo->query("SELECT id,title,genre,players FROM games ORDER BY players DESC");
$games = $stmt->fetchAll(PDO::FETCH_ASSOC);
json_response($games);
