<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class VisualizarProdutoController implements Controller
{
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

    $id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
    if (!$id) {
      header('Location: /lista-produtos');
      exit();
    }

    // Objeto Products ou null; a view usa os getters
    $produto = $this->productRepository->selecionaProduto($id);

    if ($produto === null) {
      $_SESSION['erro_admin'] = 'Produto não encontrado.';
      header('Location: /lista-produtos');
      exit();
    }

    require_once __DIR__ . '/../../../Views/admin/visualizacao-produto.php';
  }
}