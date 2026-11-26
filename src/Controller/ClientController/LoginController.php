<?php

namespace Usuario\Tcc\Controller\ClientController;

use Override;
use Usuario\Tcc\Controller\Controller;


class LoginController implements Controller{
  #[Override]
  public function requestProcess()
  {
    require_once __DIR__ . "/../../../Views/conta/login.php";
  }
}