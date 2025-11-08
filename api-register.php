<?php
// api/register.php
require __DIR__ . '/api-config.php';
$input = json_decode(file_get_contents('php://input'), true);
$username = trim($input['username'] ?? '');
$email = trim($input['email'] ?? '');
$password = $input['password'] ?? '';
if(!$username || !$email || !$password){ http_response_code(422); json_response(['success'=>false,'message'=>'All fields required']); }
$hash = password_hash($password, PASSWORD_BCRYPT);
try{
  $stmt = $pdo->prepare("INSERT INTO users(username,email,password_hash) VALUES(?,?,?)");
  $stmt->execute([$username,$email,$hash]);
  json_response(['success'=>true,'message'=>'Registration successful']);
}catch(Exception $e){
  http_response_code(409);
  json_response(['success'=>false,'message'=>'User already exists']);
}
