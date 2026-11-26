<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;


class ProdutoController implements Controller{
  #[Override]
  public function requestProcess()
  {
    require_once __DIR__ . "/../../../Views/produto.php";
  }
}