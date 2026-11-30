<?php

namespace Usuario\Tcc\Auth;

class Auth
{
    public static function iniciarSessao(): void
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
    }

    public static function exigirAdmin(): void
    {
        self::iniciarSessao();

        // não está logado
        if (empty($_SESSION['id_user'])) {
            header('Location: /login-admin');
            exit;
        }

        // está logado, mas não é admin
        if (($_SESSION['type_user'] ?? '') !== 'admin') {
            http_response_code(403);
            header('/login');
            exit;
        }
    }
}