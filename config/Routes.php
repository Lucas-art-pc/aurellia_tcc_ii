<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
use Usuario\Tcc\Controller\AdminController\AdicionarProdutoController;
use Usuario\Tcc\Controller\AdminController\DashboardController;
use Usuario\Tcc\Controller\AdminController\EditarProdutoController;
use Usuario\Tcc\Controller\AdminController\ListaProdutosController;
use Usuario\Tcc\Controller\AdminController\ProcessaEdicaoController;
use Usuario\Tcc\Controller\AdminController\VisualizarProdutoController;
use Usuario\Tcc\Controller\AdminController\LoginAdminController;
use Usuario\Tcc\Controller\AdminController\ProcessaAdicaoProdutoController;
use Usuario\Tcc\Controller\ClientController\AneisController;
use Usuario\Tcc\Controller\ClientController\BrincosController;
use Usuario\Tcc\Controller\ClientController\ColaresController;
use Usuario\Tcc\Controller\ClientController\ContatoController;
use Usuario\Tcc\Controller\ClientController\CriarContaController;
use Usuario\Tcc\Controller\ClientController\HomeController;
use Usuario\Tcc\Controller\ClientController\LoginController;
use Usuario\Tcc\Controller\ClientController\ProcessaCadastroController;
use Usuario\Tcc\Controller\AdminController\ProcessaLoginAdminController;
use Usuario\Tcc\Controller\ClientController\LogoutController;
use Usuario\Tcc\Controller\ClientController\ProcessaLoginController;
use Usuario\Tcc\Controller\ClientController\ProdutoController;
use Usuario\Tcc\Controller\ClientController\PulseirasController;

return[
  'GET|/' => [HomeController::class, 'requestProcess'],
  'GET|/brincos' => [BrincosController::class, 'requestProcess'],
  'GET|/aneis' => [AneisController::class, 'requestProcess'],
  'GET|/colares' => [ColaresController::class, 'requestProcess'],
  'GET|/pulseiras' => [PulseirasController::class, 'requestProcess'],
  'GET|/contato' => [ContatoController::class, 'requestProcess'],
  'GET|/produto' => [ProdutoController::class, 'requestProcess'],

  'GET|/login' => [LoginController::class, 'requestProcess'],
  'GET|/cadastro' => [CriarContaController::class, 'requestProcess'],

  'GET|/cadastro-produto' => [AdicionarProdutoController::class, 'requestProcess'],
  'GET|/dashboard' => [DashboardController::class, 'requestProcess'],
  'GET|/editar-produto' => [EditarProdutoController::class, 'requestProcess'],
  'GET|/lista-produtos' => [ListaProdutosController::class, 'requestProcess'],
  'GET|/login-admin' => [LoginAdminController::class, 'requestProcess'],
  'GET|/visualizar-produto' => [VisualizarProdutoController::class, 'requestProcess'],

  'POST|/login' => [ProcessaLoginController::class, 'requestProcess'],
  'POST|/cadastro' => [ProcessaCadastroController::class, 'requestProcess'],
  'POST|/login-admin' => [ProcessaLoginAdminController::class, 'requestProcess'],
  'POST|/editar-produto' => [ProcessaEdicaoController::class, 'requestProcess'],
  'POST|/adicionar-produto' => [ProcessaAdicaoProdutoController::class, 'requestProcess'],
  'POST|/logout' => [LogoutController::class, 'requestProcess']




];