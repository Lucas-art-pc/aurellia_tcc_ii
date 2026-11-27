<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class EditarProdutoController implements Controller
{
  public function __construct(private ProductRepository $productRepository) {}

  #[Override]
  public function requestProcess()
  {
    if (session_status() === PHP_SESSION_NONE) {
      session_start();
    }

    // Só admin acessa
    if (($_SESSION['type_user'] ?? null) !== 'admin') {
      header('Location: /login-admin');
      exit();
    }

    $id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
    if (!$id) {
      header('Location: /lista-produtos');
      exit();
    }

    $produto = $this->carregar($id);
    if (!$produto) {
      $_SESSION['erro_admin'] = 'Produto não encontrado.';
      header('Location: /lista-produtos');
      exit();
    }

    // Variáveis usadas pela view
    if (empty($_SESSION['csrf_token'])) {
      $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    $csrf = $_SESSION['csrf_token'];
    $erro = $_SESSION['erro_admin'] ?? null;
    unset($_SESSION['erro_admin']);

    // A view fica em src/Views (2 níveis acima); se estiver na raiz do projeto, usa 3 níveis
    $view = __DIR__ . '/../../Views/admin/editar-produto.php';
    if (!file_exists($view)) {
      $view = __DIR__ . '/../../../Views/admin/editar-produto.php';
    }
    require_once $view;
  }

  /** Busca o produto e devolve um array simples para o formulário */
  private function carregar(int $id): ?array
  {
    $resultado = $this->productRepository->selecionaProduto($id);
    if (is_array($resultado) && isset($resultado[0]) && (is_array($resultado[0]) || is_object($resultado[0]))) {
      $resultado = $resultado[0];
    }
    $d = $this->normalizar($resultado);
    if (!$d) return null;

    return [
      'id'           => (int) $this->campo($d, ['id'], $id),
      'nome'         => (string) $this->campo($d, ['nome'], ''),
      'categoria'    => (string) $this->campo($d, ['categoria'], ''),
      'subcategoria' => (string) $this->campo($d, ['subcategoria'], ''),
      'modelo'       => (string) $this->campo($d, ['modelo'], ''),
      'descricao'    => (string) $this->campo($d, ['descricao'], ''),
      'cuidados'     => (string) $this->campo($d, ['cuidados'], ''),
      'preco'        => $this->campo($d, ['preco']),
      'promocional'  => $this->campo($d, ['precopromocional', 'promocional']),
      'exibir_preco' => (bool) $this->campo($d, ['exibirpreco'], true),
      'sob_consulta' => (bool) $this->campo($d, ['sobconsulta'], false),
      'ativo'        => (bool) $this->campo($d, ['ativo'], false),
      'destaque'     => (bool) $this->campo($d, ['destaque'], false),
      'novidade'     => (bool) $this->campo($d, ['novidade'], false),
      'imagem'       => (string) $this->campo($d, ['urlimagem', 'imagem', 'url'], ''),
    ];
  }

  /** Array ou objeto (Model Products) -> array com chaves normalizadas (sem "_" e sem sufixo "prod") */
  private function normalizar(mixed $origem): array
  {
    if (empty($origem)) return [];

    if (is_object($origem)) {
      if (method_exists($origem, 'toArray')) {
        $bruto = $origem->toArray();
      } else {
        $bruto = [];
        foreach ((new \ReflectionObject($origem))->getProperties() as $p) {
          if (!$p->isInitialized($origem)) continue;
          $bruto[$p->getName()] = $p->getValue($origem);
        }
      }
    } else {
      $bruto = (array) $origem;
    }

    $saida = [];
    foreach ($bruto as $chave => $valor) {
      if ($valor instanceof \BackedEnum) $valor = $valor->value;
      elseif ($valor instanceof \DateTimeInterface) $valor = $valor->format('Y-m-d H:i:s');

      $limpa = strtolower(preg_replace('/[^a-z0-9]/i', '', (string) $chave));
      if (str_ends_with($limpa, 'prod') && $limpa !== 'prod') {
        $limpa = substr($limpa, 0, -4);
      }
      $saida[$limpa] = $valor;
    }
    return $saida;
  }

  private function campo(array $dados, array $nomes, mixed $padrao = null): mixed
  {
    foreach ($nomes as $nome) {
      if (array_key_exists($nome, $dados) && $dados[$nome] !== null && $dados[$nome] !== '') {
        return $dados[$nome];
      }
    }
    return $padrao;
  }
}