<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Auth\Auth;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class ListaProdutosController implements Controller
{


  public function __construct(private ProductRepository $productRepository) {}

  #[Override]
  public function requestProcess()
  {
    Auth::exigirAdmin();
    $produtos = $this->productRepository->listaProdutos();
    require_once __DIR__ . "/../../../Views/admin/produtos.php";
  }
}
