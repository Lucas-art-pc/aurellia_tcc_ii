<?php

namespace Usuario\Tcc\Model;

use InvalidArgumentException;

class Products
{
    public const CATEGORIAS = ['aneis', 'brincos', 'colares', 'pulseiras'];

    private ?int $idProd;
    private string $nomeProd;
    private string $categoriaProd;
    private ?string $subcategoriaProd;
    private ?string $modeloProd;
    private ?string $descricaoProd;
    private ?string $cuidadosProd;
    private float $precoProd;
    private ?float $precoPromocionalProd;
    private bool $exibirPrecoProd;
    private bool $sobConsultaProd;
    private string $imageProd;
    private bool $ativoProd;
    private bool $destaqueProd;
    private bool $novidadeProd;
    private ?string $criadoEmProd;
    private ?string $atualizadoEmProd;

    public function __construct(
        ?int $idProd,
        string $nomeProd,
        string $categoriaProd,
        float $precoProd,
        string $imageProd,
        ?string $subcategoriaProd = null,
        ?string $modeloProd = null,
        ?string $descricaoProd = null,
        ?string $cuidadosProd = null,
        ?float $precoPromocionalProd = null,
        bool $exibirPrecoProd = true,
        bool $sobConsultaProd = false,
        bool $ativoProd = true,
        bool $destaqueProd = false,
        bool $novidadeProd = false,
        ?string $criadoEmProd = null,
        ?string $atualizadoEmProd = null
    ) {
        if (!in_array($categoriaProd, self::CATEGORIAS, true)) {
            throw new InvalidArgumentException("Categoria inválida: $categoriaProd");
        }
        if ($precoProd < 0) {
            throw new InvalidArgumentException("O preço não pode ser negativo.");
        }
        if ($precoPromocionalProd !== null
            && ($precoPromocionalProd < 0 || $precoPromocionalProd >= $precoProd)) {
            throw new InvalidArgumentException("O preço promocional deve ser menor que o preço normal.");
        }

        $this->idProd               = $idProd;
        $this->nomeProd             = $nomeProd;
        $this->categoriaProd        = $categoriaProd;
        $this->subcategoriaProd     = $subcategoriaProd;
        $this->modeloProd           = $modeloProd;
        $this->descricaoProd        = $descricaoProd;
        $this->cuidadosProd         = $cuidadosProd;
        $this->precoProd            = $precoProd;
        $this->precoPromocionalProd = $precoPromocionalProd;
        $this->exibirPrecoProd      = $exibirPrecoProd;
        $this->sobConsultaProd      = $sobConsultaProd;
        $this->imageProd            = $imageProd;
        $this->ativoProd            = $ativoProd;
        $this->destaqueProd         = $destaqueProd;
        $this->novidadeProd         = $novidadeProd;
        $this->criadoEmProd         = $criadoEmProd;
        $this->atualizadoEmProd     = $atualizadoEmProd;
    }

    /**
     * Cria o objeto a partir de uma linha do banco (PDO::FETCH_ASSOC).
     */
    public static function fromArray(array $row): self
    {
        return new self(
            isset($row['id_prod']) ? (int) $row['id_prod'] : null,
            $row['nome_prod'],
            $row['categoria_prod'],
            (float) $row['preco_prod'],
            $row['url_imagem_prod'],
            $row['subcategoria_prod'] ?? null,
            $row['modelo_prod'] ?? null,
            $row['descricao_prod'] ?? null,
            $row['cuidados_prod'] ?? null,
            isset($row['preco_promocional_prod']) ? (float) $row['preco_promocional_prod'] : null,
            (bool) ($row['exibir_preco_prod'] ?? 1),
            (bool) ($row['sob_consulta_prod'] ?? 0),
            (bool) ($row['ativo_prod'] ?? 1),
            (bool) ($row['destaque_prod'] ?? 0),
            (bool) ($row['novidade_prod'] ?? 0),
            $row['criado_em_prod'] ?? null,
            $row['atualizado_em_prod'] ?? null
        );
    }

    // ------------------------------------------------------------------
    // Setters
    // ------------------------------------------------------------------

    public function setImage(string $image): void
    {
        $this->imageProd = $image;
    }

    // ------------------------------------------------------------------
    // Getters
    // ------------------------------------------------------------------

    public function getId(): ?int
    {
        return $this->idProd;
    }

    public function getNome(): string
    {
        return $this->nomeProd;
    }

    public function getCategoria(): string
    {
        return $this->categoriaProd;
    }

    public function getSubcategoria(): ?string
    {
        return $this->subcategoriaProd;
    }

    public function getModelo(): ?string
    {
        return $this->modeloProd;
    }

    public function getDescricao(): ?string
    {
        return $this->descricaoProd;
    }

    public function getCuidados(): ?string
    {
        return $this->cuidadosProd;
    }

    public function getPreco(): float
    {
        return $this->precoProd;
    }

    public function getPrecoPromocional(): ?float
    {
        return $this->precoPromocionalProd;
    }

    public function getImagem(): string
    {
        return $this->imageProd;
    }

    public function getCriadoEm(): ?string
    {
        return $this->criadoEmProd;
    }

    public function getAtualizadoEm(): ?string
    {
        return $this->atualizadoEmProd;
    }

    // ------------------------------------------------------------------
    // Flags (booleanos)
    // ------------------------------------------------------------------

    public function isExibirPreco(): bool
    {
        return $this->exibirPrecoProd;
    }

    public function isSobConsulta(): bool
    {
        return $this->sobConsultaProd;
    }

    public function isAtivo(): bool
    {
        return $this->ativoProd;
    }

    public function isDestaque(): bool
    {
        return $this->destaqueProd;
    }

    public function isNovidade(): bool
    {
        return $this->novidadeProd;
    }

    public function isEmPromocao(): bool
    {
        return $this->precoPromocionalProd !== null;
    }

    // ------------------------------------------------------------------
    // Formatação
    // ------------------------------------------------------------------

    public function getImagemFormatada(): string
    {
        return "./img/" . $this->getImagem();
    }

    private function formatarMoeda(float $valor): string
    {
        return "R$ " . number_format($valor, 2, ',', '.');
    }

    public function getPrecoFormatado(): string
    {
        return $this->formatarMoeda($this->precoProd);
    }

    public function getPrecoPromocionalFormatado(): ?string
    {
        return $this->isEmPromocao()
            ? $this->formatarMoeda($this->precoPromocionalProd)
            : null;
    }

    /**
     * Preço efetivo (promocional, se existir; senão o normal).
     */
    public function getPrecoFinal(): float
    {
        return $this->precoPromocionalProd ?? $this->precoProd;
    }

    public function getPrecoFinalFormatado(): string
    {
        return $this->formatarMoeda($this->getPrecoFinal());
    }

    /**
     * Texto pronto para exibir na vitrine, respeitando
     * exibir_preco_prod e sob_consulta_prod.
     */
    public function getPrecoExibicao(): string
    {
        if ($this->sobConsultaProd || !$this->exibirPrecoProd) {
            return "Sob consulta";
        }
        return $this->getPrecoFinalFormatado();
    }
}