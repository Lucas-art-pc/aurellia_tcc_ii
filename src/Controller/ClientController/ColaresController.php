<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class ColaresController implements Controller{
  public function __construct(private ProductRepository $productRepository ){}
  #[Override]
  public function requestProcess()
  {
    $colares = $this->productRepository->listaColares();
    require_once __DIR__ . "/../../../Views/colares.php";
  }
}