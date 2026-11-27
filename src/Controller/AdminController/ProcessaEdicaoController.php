<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class ProcessaEdicaoController implements Controller
{
  private const CATEGORIAS = ['aneis', 'brincos', 'colares', 'pulseiras'];
  private const TIPOS_IMAGEM = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
  private const TAMANHO_MAXIMO = 2 * 1024 * 1024; // 2 MB

  public function __construct(private ProductRepository $productRepository) {}

  #[Override]
  public function requestProcess()
  {
    if (session_status() === PHP_SESSION_NONE) {
      session_start();
    }

    // Só admin acessa
    if (($_SESSION['type_user'] ?? null) !== 'admin') {
      header('Location: /login-admin');
      exit();
    }

    // Esta rota só aceita POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
      header('Location: /lista-produtos');
      exit();
    }

    // O id vem no campo oculto do formulário ou, como reserva, na URL (?id=)
    $id = filter_input(INPUT_POST, 'id', FILTER_VALIDATE_INT)
      ?: filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
    if (!$id) {
      $_SESSION['erro_admin'] = 'Produto inválido.';
      header('Location: /lista-produtos');
      exit();
    }

    // CSRF
    $token = (string) ($_POST['csrf_token'] ?? '');
    if (!hash_equals((string) ($_SESSION['csrf_token'] ?? ''), $token)) {
      $this->voltar($id, 'Sessão expirada. Tente novamente.');
    }

    $nome         = trim((string) ($_POST['name'] ?? ''));
    $categoria    = (string) ($_POST['category'] ?? '');
    $subcategoria = trim((string) ($_POST['subcategory'] ?? ''));
    $modelo       = trim((string) ($_POST['model'] ?? ''));
    $descricao    = trim((string) ($_POST['description'] ?? ''));
    $cuidados     = trim((string) ($_POST['careInstructions'] ?? ''));

    $preco = filter_var($_POST['price'] ?? '', FILTER_VALIDATE_FLOAT);
    $promoBruto = trim((string) ($_POST['promotionalPrice'] ?? ''));
    $promo = $promoBruto === '' ? null : filter_var($promoBruto, FILTER_VALIDATE_FLOAT);

    // Validações
    if ($nome === '' || mb_strlen($nome) > 100) {
      $this->voltar($id, 'Informe o nome do produto (até 100 caracteres).');
    }
    if (!in_array($categoria, self::CATEGORIAS, true)) {
      $this->voltar($id, 'Categoria inválida.');
    }
    if (mb_strlen($subcategoria) > 80 || mb_strlen($modelo) > 80) {
      $this->voltar($id, 'Subcategoria e modelo aceitam até 80 caracteres.');
    }
    if ($preco === false || $preco < 0) {
      $this->voltar($id, 'Informe um preço válido.');
    }
    if ($promo === false || ($promo !== null && $promo < 0)) {
      $this->voltar($id, 'Preço promocional inválido.');
    }

    // Imagem (opcional): null = mantém a atual
    $urlImagem = null;
    $arquivo = $_FILES['imagem'] ?? null;
    if ($arquivo && $arquivo['error'] !== UPLOAD_ERR_NO_FILE) {
      $urlImagem = $this->salvarImagem($arquivo, $id);
    }

    try {
      $this->productRepository->atualizarProduto($id, [
        'nome'         => $nome,
        'categoria'    => $categoria,
        'subcategoria' => $subcategoria !== '' ? $subcategoria : null,
        'modelo'       => $modelo !== '' ? $modelo : null,
        'descricao'    => $descricao !== '' ? $descricao : null,
        'cuidados'     => $cuidados !== '' ? $cuidados : null,
        'preco'        => $preco,
        'promocional'  => $promo,
        'exibir_preco' => isset($_POST['showPrice']) ? 1 : 0,
        'sob_consulta' => isset($_POST['consultation']) ? 1 : 0,
        'imagem'       => $urlImagem,
        'ativo'        => isset($_POST['active']) ? 1 : 0,
        'destaque'     => isset($_POST['featured']) ? 1 : 0,
        'novidade'     => isset($_POST['newArrival']) ? 1 : 0,
      ]);
    } catch (\PDOException $e) {
      error_log('Erro ao atualizar produto ' . $id . ': ' . $e->getMessage());
      $this->voltar($id, 'Não foi possível salvar as alterações.');
    }

    $_SESSION['sucesso_admin'] = 'Produto atualizado com sucesso.';
    header('Location: /lista-produtos');
    exit();
  }

  /** Valida e grava a imagem em public/uploads/produtos. Retorna a URL pública. */
  private function salvarImagem(array $arquivo, int $id): string
  {
    if ($arquivo['error'] !== UPLOAD_ERR_OK) {
      $this->voltar($id, 'Não foi possível enviar a imagem.');
    }
    if ($arquivo['size'] > self::TAMANHO_MAXIMO) {
      $this->voltar($id, 'A imagem deve ter no máximo 2 MB.');
    }

    $mime = (new \finfo(FILEINFO_MIME_TYPE))->file($arquivo['tmp_name']);
    if (!isset(self::TIPOS_IMAGEM[$mime])) {
      $this->voltar($id, 'Use imagens JPG, PNG ou WebP.');
    }

    $pasta = dirname(__DIR__, 3) . '/public/uploads/produtos';
    if (!is_dir($pasta) && !mkdir($pasta, 0775, true)) {
      $this->voltar($id, 'Não foi possível criar a pasta de imagens.');
    }

    $nomeArquivo = bin2hex(random_bytes(12)) . '.' . self::TIPOS_IMAGEM[$mime];
    if (!move_uploaded_file($arquivo['tmp_name'], $pasta . '/' . $nomeArquivo)) {
      $this->voltar($id, 'Falha ao salvar a imagem.');
    }

    return '/uploads/produtos/' . $nomeArquivo;
  }

  private function voltar(int $id, string $mensagem): never
  {
    $_SESSION['erro_admin'] = $mensagem;
    header('Location: /editar-produto?id=' . $id);
    exit();
  }
}