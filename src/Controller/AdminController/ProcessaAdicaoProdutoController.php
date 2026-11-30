<?php

namespace Usuario\Tcc\Controller\AdminController;

use Override;
use Throwable;
use Usuario\Tcc\Auth\Auth;
use Usuario\Tcc\Controller\Controller;
use Usuario\Tcc\Model\Products;
use Usuario\Tcc\Repository\ProductRepository;

class ProcessaAdicaoProdutoController implements Controller
{
  private const CATEGORIAS = ['aneis', 'brincos', 'colares', 'pulseiras'];
  private const MAX_IMAGEM_BYTES = 2 * 1024 * 1024;
  private const MIME_PERMITIDOS = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
  ];
  // Pasta relativa à raiz pública do site (document root).
  private const PASTA_UPLOAD = '/uploads/produtos/';

  public function __construct(private ProductRepository $productRepository)
  {}

  #[Override]
  public function requestProcess()
  {
    Auth::exigirAdmin();
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
      $this->redirecionar('/adicionar-produto');
    }

    $dados = $this->coletarDados();

    $erro = $this->validar($dados);
    if ($erro !== null) {
      $this->voltarComErro($erro);
    }

    $nomeImagem = null;

    try {
      [$nomeImagem, $erro] = $this->salvarImagem();
      if ($erro !== null) {
        $this->voltarComErro($erro);
      }

      $produto = new Products(
        null,                       // id
        $dados['name'],             // nome
        $dados['category'],         // categoria
        $dados['price'],            // preço
        $nomeImagem ?? '',          // imagem
        $dados['subcategory'],      // subcategoria
        $dados['model'],            // modelo
        $dados['description'],      // descrição
        $dados['careInstructions'], // cuidados
        $dados['promotionalPrice'], // preço promocional
        $dados['showPrice'],        // exibir preço
        $dados['consultation'],     // sob consulta
        $dados['active'],           // ativo
        $dados['featured'],         // destaque
        $dados['newArrival']        // novidade
      );

      $this->productRepository->adicionaProduto($produto);
    } catch (Throwable $e) {
      $this->removerArquivo($nomeImagem);
      error_log('[ProcessaInsercao] ' . $e->getMessage() . ' em ' . $e->getFile() . ':' . $e->getLine());
      $this->voltarComErro('Não foi possível salvar o produto.');
    }

    $this->redirecionar('/lista-produtos?sucesso=1');
  }

  private function coletarDados(): array
  {
    $texto = static fn(string $campo): string => trim((string) ($_POST[$campo] ?? ''));
    $numero = static fn(string $campo): ?float => trim((string) ($_POST[$campo] ?? '')) !== ''
      ? (float) str_replace(',', '.', $_POST[$campo])
      : null;

    return [
      'name'             => $texto('name'),
      'category'         => $texto('category'),
      'subcategory'      => $texto('subcategory') ?: null,
      'model'            => $texto('model') ?: null,
      'description'      => $texto('description') ?: null,
      'careInstructions' => $texto('careInstructions') ?: null,
      'price'            => $numero('price'),
      'promotionalPrice' => $numero('promotionalPrice'),
      'showPrice'        => isset($_POST['showPrice']),
      'consultation'     => isset($_POST['consultation']),
      'active'           => isset($_POST['active']),
      'featured'         => isset($_POST['featured']),
      'newArrival'       => isset($_POST['newArrival']),
    ];
  }

  private function validar(array $d): ?string
  {
    if ($d['name'] === '' || mb_strlen($d['name']) > 100) {
      return 'Informe o nome do produto (até 100 caracteres).';
    }
    if (!in_array($d['category'], self::CATEGORIAS, true)) {
      return 'Categoria inválida.';
    }
    if ($d['model'] !== null && mb_strlen($d['model']) > 80) {
      return 'O modelo deve ter até 80 caracteres.';
    }
    if ($d['price'] === null || $d['price'] < 0) {
      return 'Informe um preço válido.';
    }
    if ($d['promotionalPrice'] !== null) {
      if ($d['promotionalPrice'] < 0) {
        return 'Preço promocional inválido.';
      }
      if ($d['promotionalPrice'] >= $d['price']) {
        return 'O preço promocional deve ser menor que o preço.';
      }
    }

    return null;
  }

  /**
   * Salva só a primeira imagem enviada (a tabela tem uma única coluna de imagem).
   * Aceita tanto name="images[]" quanto name="images".
   *
   * @return array{0: ?string, 1: ?string} [nome do arquivo salvo, erro]
   */
  private function salvarImagem(): array
  {
    $arquivo = $_FILES['images'] ?? null;
    if ($arquivo === null) {
      return [null, null];
    }

    // Normaliza para um único arquivo.
    $erroUpload = is_array($arquivo['error']) ? ($arquivo['error'][0] ?? UPLOAD_ERR_NO_FILE) : $arquivo['error'];
    $tmp        = is_array($arquivo['tmp_name']) ? ($arquivo['tmp_name'][0] ?? '') : $arquivo['tmp_name'];
    $tamanho    = is_array($arquivo['size']) ? ($arquivo['size'][0] ?? 0) : $arquivo['size'];

    if ($erroUpload === UPLOAD_ERR_NO_FILE) {
      return [null, null];
    }
    if ($erroUpload === UPLOAD_ERR_INI_SIZE || $erroUpload === UPLOAD_ERR_FORM_SIZE || $tamanho > self::MAX_IMAGEM_BYTES) {
      return [null, 'A imagem excede 2 MB.'];
    }
    if ($erroUpload !== UPLOAD_ERR_OK || !is_uploaded_file($tmp)) {
      return [null, 'Falha no envio da imagem.'];
    }

    $mime = (new \finfo(FILEINFO_MIME_TYPE))->file($tmp);
    if (!isset(self::MIME_PERMITIDOS[$mime])) {
      return [null, 'A imagem deve ser JPG, PNG ou WebP.'];
    }

    $pasta = rtrim($_SERVER['DOCUMENT_ROOT'], '/') . self::PASTA_UPLOAD;
    if (!is_dir($pasta) && !mkdir($pasta, 0755, true) && !is_dir($pasta)) {
      return [null, 'Não foi possível criar a pasta de imagens.'];
    }

    $nome = bin2hex(random_bytes(16)) . '.' . self::MIME_PERMITIDOS[$mime];
    if (!move_uploaded_file($tmp, $pasta . $nome)) {
      return [null, 'Não foi possível salvar a imagem.'];
    }

    return [$nome, null];
  }

  private function removerArquivo(?string $nome): void
  {
    if ($nome === null) {
      return;
    }
    $caminho = rtrim($_SERVER['DOCUMENT_ROOT'], '/') . self::PASTA_UPLOAD . basename($nome);
    if (is_file($caminho)) {
      unlink($caminho);
    }
  }

  private function voltarComErro(string $mensagem): never
  {
    $this->redirecionar('/adicionar-produto?erro=' . urlencode($mensagem));
  }

  private function redirecionar(string $url): never
  {
    header('Location: ' . $url);
    exit;
  }
}