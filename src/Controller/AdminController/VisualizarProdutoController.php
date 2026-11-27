<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Repository\ProductRepository;

class VisualizarProdutoController implements Controller
{
  private const CATEGORIAS = [
    'aneis'     => 'Anéis',
    'brincos'   => 'Brincos',
    'colares'   => 'Colares',
    'pulseiras' => 'Pulseiras',
  ];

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

    $resultado = $this->productRepository->selecionaProduto($id);

    // Se o repositório devolver uma lista (fetchAll), pega o primeiro item
    if (is_array($resultado) && isset($resultado[0]) && (is_array($resultado[0]) || is_object($resultado[0]))) {
      $resultado = $resultado[0];
    }

    $dados = $this->normalizar($resultado);

    if (!$dados) {
      $_SESSION['erro_admin'] = 'Produto não encontrado.';
      header('Location: /lista-produtos');
      exit();
    }

    $preco       = $this->numero($this->campo($dados, ['preco']));
    $promocional = $this->numero($this->campo($dados, ['precopromocional', 'promocional']));
    $emPromocao  = $promocional !== null && $preco !== null && $promocional < $preco;

    $categoria = (string) $this->campo($dados, ['categoria'], '');

    $produto = [
      'id'            => (int) $this->campo($dados, ['id'], $id),
      'nome'          => (string) $this->campo($dados, ['nome'], ''),
      'categoria'     => self::CATEGORIAS[$categoria] ?? $categoria,
      'subcategoria'  => (string) $this->campo($dados, ['subcategoria'], ''),
      'modelo'        => (string) $this->campo($dados, ['modelo'], ''),
      'descricao'     => (string) $this->campo($dados, ['descricao'], ''),
      'cuidados'      => (string) $this->campo($dados, ['cuidados'], ''),
      // Preço final: o promocional (quando menor) ou o normal; "de" só aparece em promoção
      'preco'         => $emPromocao ? $promocional : $preco,
      'preco_de'      => $emPromocao ? $preco : null,
      'exibir_preco'  => (bool) $this->campo($dados, ['exibirpreco'], true),
      'sob_consulta'  => (bool) $this->campo($dados, ['sobconsulta'], false),
      'publicado'     => (bool) $this->campo($dados, ['ativo'], false),
      'destaque'      => (bool) $this->campo($dados, ['destaque'], false),
      'novidade'      => (bool) $this->campo($dados, ['novidade'], false),
      'imagens'       => array_values(array_filter([trim((string) $this->campo($dados, ['urlimagem', 'imagem', 'url'], ''))])),
      'criado_em'     => $this->campo($dados, ['criadoem']),
      'atualizado_em' => $this->campo($dados, ['atualizadoem']),
    ];

    // Especificações: monta a partir das colunas que existem
    $produto['specs'] = array_filter([
      'Categoria'    => $produto['categoria'],
      'Subcategoria' => $produto['subcategoria'],
      'Modelo'       => $produto['modelo'],
    ], fn($v) => $v !== '' && $v !== null);

    // A view fica em src/Views (2 níveis acima); se estiver na raiz do projeto, usa 3 níveis
    $view = __DIR__ . '/../../Views/admin/visualizacao-produto.php';
    if (!file_exists($view)) {
      $view = __DIR__ . '/../../../Views/admin/visualizacao-produto.php';
    }
    require_once $view;
  }

  /**
   * Converte array OU objeto (Model Products) em um array com chaves normalizadas:
   * minúsculas, sem "_" e sem o sufixo "prod" (nome_prod, nomeProd, nome => "nome").
   */
  private function normalizar(mixed $origem): array
  {
    if (empty($origem)) return [];

    if (is_object($origem)) {
      if (method_exists($origem, 'toArray')) {
        $bruto = $origem->toArray();
      } else {
        $bruto = [];
        $reflexao = new \ReflectionObject($origem);
        foreach ($reflexao->getProperties() as $propriedade) {
          if (!$propriedade->isInitialized($origem)) continue;
          $bruto[$propriedade->getName()] = $propriedade->getValue($origem);
        }
      }
    } else {
      $bruto = (array) $origem;
    }

    $normalizado = [];
    foreach ($bruto as $chave => $valor) {
      if ($valor instanceof \BackedEnum) $valor = $valor->value;
      elseif ($valor instanceof \DateTimeInterface) $valor = $valor->format('Y-m-d H:i:s');

      $limpa = strtolower(preg_replace('/[^a-z0-9]/i', '', (string) $chave));
      if (str_ends_with($limpa, 'prod') && $limpa !== 'prod') {
        $limpa = substr($limpa, 0, -4);
      }
      $normalizado[$limpa] = $valor;
    }
    return $normalizado;
  }

  /** Primeiro campo existente e não vazio entre os nomes candidatos */
  private function campo(array $dados, array $nomes, mixed $padrao = null): mixed
  {
    foreach ($nomes as $nome) {
      if (array_key_exists($nome, $dados) && $dados[$nome] !== null && $dados[$nome] !== '') {
        return $dados[$nome];
      }
    }
    return $padrao;
  }

  private function numero(mixed $valor): ?float
  {
    if ($valor === null || $valor === '') return null;
    if (is_numeric($valor)) return (float) $valor;
    // Aceita "1.200,50"
    $limpo = str_replace(['.', ','], ['', '.'], preg_replace('/[^\d,.-]/', '', (string) $valor));
    return is_numeric($limpo) ? (float) $limpo : null;
  }
}