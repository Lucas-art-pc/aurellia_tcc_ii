<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Auth\Auth;
use Usuario\Tcc\Controller\Controller;


class AdicionarProdutoController implements Controller{
  #[Override]
  public function requestProcess()
  {
    Auth::exigirAdmin();
    require_once __DIR__ . "/../../../Views/admin/adicionar-produto.php";
  }
}