<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class ProdutoController implements Controller{
  public function __construct(private ProductRepository $productRepository)
  {}
  #[Override]
  public function requestProcess()
  {
    $produto = $this->productRepository->selecionaProduto($_GET['id']);
    require_once __DIR__ . "/../../../Views/produto.php";
  }
}