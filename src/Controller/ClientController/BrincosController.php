<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class BrincosController implements Controller{
  public function __construct(private ProductRepository $productRepository ){}
  #[Override]
  public function requestProcess()
  {
    $brincos = $this->productRepository->listaBrincos();
    require_once __DIR__ . "/../../../Views/brincos.php";
  }
}