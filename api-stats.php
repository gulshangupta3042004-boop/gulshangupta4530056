<?php
// api/stats.php
require __DIR__ . '/api-config.php';

// If empty, seed some data once
$exists = $pdo->query("SELECT COUNT(*) FROM games")->fetchColumn();
if(!$exists){
  $pdo->exec("INSERT INTO games(title,genre,players) VALUES
    ('Valor Knights','FPS',12450),
    ('Mythic Arena','MOBA',9820),
    ('Rally Rush','Racing',4530),
    ('Galaxy Tactics','Strategy',7200)");
}

$texists = $pdo->query("SELECT COUNT(*) FROM tournaments")->fetchColumn();
if(!$texists){
  $pdo->exec("INSERT INTO tournaments(name,game,prize,slots) VALUES
    ('Diwali Cup','Valor Knights','₹50,000','128/256'),
    ('Mumbai Open','Mythic Arena','₹25,000','64/128')");
}

$players = (int)$pdo->query("SELECT COALESCE(SUM(players),0) FROM games")->fetchColumn();
$games = (int)$pdo->query("SELECT COUNT(*) FROM games")->fetchColumn();
$tournaments = (int)$pdo->query("SELECT COUNT(*) FROM tournaments")->fetchColumn();

json_response(['players'=>$players,'games'=>$games,'tournaments'=>$tournaments]);
