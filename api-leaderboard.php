<?php
// api/leaderboard.php
require __DIR__ . '/api-config.php';

$range = $_GET['range'] ?? 'weekly';

// For demo, create an in-memory leaderboard by range
$seed = [
  'weekly' => [
    ['username'=>'ShadowX','score'=>15890],
    ['username'=>'NovaPrime','score'=>14980],
    ['username'=>'AceRider','score'=>13940],
    ['username'=>'LunaByte','score'=>13220],
    ['username'=>'BlazeIN','score'=>12750]
  ],
  'monthly' => [
    ['username'=>'CyberMonk','score'=>58990],
    ['username'=>'WolfPack','score'=>57340],
    ['username'=>'ViperIN','score'=>55210]
  ],
  'alltime' => [
    ['username'=>'MythLegend','score'=>999999],
    ['username'=>'ProKiller','score'=>850340]
  ]
];

json_response($seed[$range] ?? $seed['weekly']);
