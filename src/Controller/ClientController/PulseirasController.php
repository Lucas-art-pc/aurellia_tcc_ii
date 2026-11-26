<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class PulseirasController implements Controller{
  public function __construct(private ProductRepository $productRepository ){}
  #[Override]
  public function requestProcess()
  {
    $pulseiras = $this->productRepository->listaPulseiras();
    require_once __DIR__ . "/../../../Views/pulseiras.php";
  }
}