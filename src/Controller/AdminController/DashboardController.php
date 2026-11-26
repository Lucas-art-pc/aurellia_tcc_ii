<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class DashboardController implements Controller{
  
  public function __construct(private ProductRepository $productRepository) {}
  #[Override]
  public function requestProcess()
  {
    $contadorAtivos = $this->productRepository->contaProdutosAtivos();
    $produtosAtualizados = $this->productRepository->atualizadosRecentemente();
    $contadorProdutos = $this->productRepository->contaProdutos();
    require_once __DIR__ . "/../../../Views/admin/dashboard.php";
  }
}