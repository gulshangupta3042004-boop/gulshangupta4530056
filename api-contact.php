<?php
// api/contact.php
require __DIR__ . '/api-config.php';
$input = json_decode(file_get_contents('php://input'), true);
$name = trim($input['name'] ?? '');
$email = trim($input['email'] ?? '');
$message = trim($input['message'] ?? '');
if(!$name || !$email || !$message){ http_response_code(422); json_response(['success'=>false,'message'=>'All fields required']); }
$stmt = $pdo->prepare("INSERT INTO messages(name,email,message) VALUES(?,?,?)");
$stmt->execute([$name,$email,$message]);
json_response(['success'=>true,'message'=>'Message received']);
