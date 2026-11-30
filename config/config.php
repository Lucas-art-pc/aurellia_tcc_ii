<?php

return [
    'host' => getenv('MYSQLHOST') ?: 'localhost',
    'port' => getenv('MYSQLPORT') ?: '3306',
    'name' => getenv('MYSQLDATABASE') ?: 'nome_do_seu_banco',
    'user' => getenv('MYSQLUSER') ?: 'root',
    'pass' => getenv('MYSQLPASSWORD') ?: '',
];