<?php
// api/login.php
require __DIR__ . '/api-config.php';
$input = json_decode(file_get_contents('php://input'), true);
$email = trim($input['email'] ?? '');
$password = $input['password'] ?? '';
if(!$email || !$password){ http_response_code(422); json_response(['success'=>false,'message'=>'Email and password required']); }
$stmt = $pdo->prepare("SELECT id,username,password_hash FROM users WHERE email=?");
$stmt->execute([$email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);
if($user && password_verify($password, $user['password_hash'])){
  // Simple stateless session token (demo only)
  $token = base64_encode(json_encode(['uid'=>$user['id'],'ts'=>time()]));
  json_response(['success'=>true,'message'=>'Login successful','token'=>$token,'username'=>$user['username']]);
}
http_response_code(401);
json_response(['success'=>false,'message'=>'Invalid credentials']);
