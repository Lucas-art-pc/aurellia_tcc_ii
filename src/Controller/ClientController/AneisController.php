<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class AneisController implements Controller{

  public function __construct(private ProductRepository $productRepository ){}
  #[Override]
  public function requestProcess()
  {

    $aneis = $this->productRepository->listaAneis();
    require_once __DIR__ . "/../../../Views/aneis.php";
  }
}