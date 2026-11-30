<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Auth\Auth;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class DashboardController implements Controller{
  
  public function __construct(private ProductRepository $productRepository) {}
  #[Override]
  public function requestProcess()
  {
    Auth::exigirAdmin();
    $contadorAtivos = $this->productRepository->contaProdutosAtivos();
    $produtosAtualizados = $this->productRepository->atualizadosRecentemente();
    $contadorProdutos = $this->productRepository->contaProdutos();
    $contadorDestaque = $this->productRepository->contaDestaques();
    $contadorNovidades = $this->productRepository->contaNovidades();
    require_once __DIR__ . "/../../../Views/admin/dashboard.php";
  }
}