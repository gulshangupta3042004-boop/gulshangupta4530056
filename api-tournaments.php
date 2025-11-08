<?php
// api/tournaments.php
require __DIR__ . '/api-config.php';
$stmt = $pdo->query("SELECT id,name,game,prize,slots FROM tournaments ORDER BY id DESC");
$tournaments = $stmt->fetchAll(PDO::FETCH_ASSOC);
json_response($tournaments);
