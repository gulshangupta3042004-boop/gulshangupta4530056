<?php
// api/config.php
// Simple SQLite setup for demo; switch to MySQL by updating DSN
$dsn = 'sqlite:' . __DIR__ . '/guptagaming.db';
try{
  $pdo = new PDO($dsn);
  $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
  // Create tables if not exists
  $pdo->exec("CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      email TEXT UNIQUE,
      password_hash TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      message TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS games (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      genre TEXT,
      players INTEGER DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS tournaments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      game TEXT,
      prize TEXT,
      slots TEXT
  );
  ");
}catch(Exception $e){
  http_response_code(500);
  echo json_encode(['error'=>'DB connection failed']);
  exit;
}

function json_response($data){
  header('Content-Type: application/json');
  echo json_encode($data);
  exit;
}
