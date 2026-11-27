<?php

namespace Usuario\Tcc\Controller\AdminController;

use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\UserRepository;

class ProcessaLoginAdminController implements Controller
{
  public function __construct(private UserRepository $userRepository) {}

  public function requestProcess()
  {
    if (isset($_POST['autenticar'])) {
      if (session_status() === PHP_SESSION_NONE) {
        session_start();
      }

      $email = filter_input(INPUT_POST, 'email_user', FILTER_VALIDATE_EMAIL);
      $senha = (string) ($_POST['password_user'] ?? '');

      if (!$email || $senha === '') {
        return $this->voltarComErro('Email ou senha inválidos');
      }

      $user = $this->userRepository->buscarPorEmail($email);

      if (
        $user
        && password_verify($senha, $user['password_user'])
        && $user['type_user'] === 'admin'
      ) {
        session_regenerate_id(true);
        $_SESSION['id_user']    = $user['id_user'];
        $_SESSION['name_user']  = $user['name_user'] ?? '';
        $_SESSION['email_user'] = $user['email_user'];
        $_SESSION['type_user']  = $user['type_user'];
        header('Location: /dashboard');
        exit();
      }

      return $this->voltarComErro('Email ou senha inválidos');
    }

    // Requisição GET: mostra o formulário de login do admin
    require_once __DIR__ . '/../../Views/admin/tela-login.php';
  }

  private function voltarComErro(string $mensagem): void
  {
    $_SESSION['erro_admin'] = $mensagem;
    header('Location: /login-admin');
    exit();
  }
}