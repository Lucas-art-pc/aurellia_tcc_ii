<?php

namespace Usuario\Tcc\Controller\ClientController;

use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\UserRepository;

class ProcessaLoginController implements Controller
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
        $_SESSION['erro'] = 'Email ou senha inválidos';
        header('Location: /login');
        exit();
      }

      $user = $this->userRepository->buscarPorEmail($email);

      if ($user && password_verify($senha, $user['password_user'])) {
        session_regenerate_id(true);
        $_SESSION['id_user'] = $user['id_user'];
        $_SESSION['name_user'] = $user['name_user'];
        header('Location: /');
        exit();
      }

      $_SESSION['erro'] = 'Email ou senha inválidos';
      header('Location: /login');
      exit();
    }

    // Requisição GET: mostra o formulário de login
    require_once __DIR__ . "../../../Views/conta/login.php";
  }
}