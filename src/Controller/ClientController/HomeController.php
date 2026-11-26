<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class HomeController implements Controller{
  public function __construct(private ProductRepository $productRepository ){}
  #[Override]
  public function requestProcess()
  {
    $destaques = $this->productRepository->listaDestaques();
    $novidades = $this->productRepository->listaNovidades();
    require_once __DIR__ . "/../../../Views/index.php";
  }
}