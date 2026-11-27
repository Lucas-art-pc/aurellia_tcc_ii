<?php

namespace Usuario\Tcc\Controller\ClientController;

use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\UserRepository;

class ProcessaCadastroController implements Controller
{
  public function __construct(private UserRepository $userRepository) {}

  public function requestProcess()
  {
    if (isset($_POST['criar'])) {
      error_log(print_r($_POST, true));
      if (session_status() === PHP_SESSION_NONE) {
        session_start();
      }

      $nome  = trim((string) filter_input(INPUT_POST, 'name_user', FILTER_SANITIZE_SPECIAL_CHARS));
      $email = filter_input(INPUT_POST, 'email_user', FILTER_VALIDATE_EMAIL);
      $type = 'user';
      $senha = (string) filter_input(INPUT_POST, 'password_user');

      // Validações
      if (mb_strlen($nome) < 2) {
        return $this->voltarComErro('Informe seu nome completo.');
      }
      if (!$email) {
        return $this->voltarComErro('Digite um e-mail válido.');
      }
      if (
        strlen($senha) < 8
        || !preg_match('/[A-Z]/', $senha)
        || !preg_match('/[a-z]/', $senha)
        || !preg_match('/\d/', $senha)
        || !preg_match('/[^A-Za-z0-9]/', $senha)
      ) {
        return $this->voltarComErro('A senha não atende aos requisitos de segurança.');
      }

      // E-mail já cadastrado?
      if ($this->userRepository->buscarPorEmail($email)) {
        return $this->voltarComErro('Este e-mail já está cadastrado.');
      }

      // Cria o usuário com a senha em hash
      $hash = password_hash($senha, PASSWORD_DEFAULT);
      $idUser = $this->userRepository->criar($nome, $email, $type, $hash);

      if (!$idUser) {
        return $this->voltarComErro('Não foi possível criar a conta. Tente novamente.');
      }

      // Já deixa o usuário logado
      session_regenerate_id(true);
      $_SESSION['id_user'] = $idUser;
      $_SESSION['name_user'] = $nome;
      $_SESSION['type_user'] = $type;

      header('Location: /');
      exit();
    }

    // Requisição GET: mostra o formulário de cadastro
    require_once __DIR__ . "../../../Views/conta/cadastro.php";
  }

  private function voltarComErro(string $mensagem): void
{
    error_log('ERRO CADASTRO: ' . $mensagem);
    $_SESSION['erro'] = $mensagem;
    header('Location: /cadastro');
    exit();
}
}