<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Controller\Controller;


class EditarProdutoController implements Controller{
  #[Override]
  public function requestProcess()
  {
    require_once __DIR__ . "/../../../Views/admin/editar-produto.php";
  }
}