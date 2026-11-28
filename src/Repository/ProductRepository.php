<?php

namespace Usuario\Tcc\Repository;

use PDO;
use PDOStatement;
use Usuario\Tcc\Model\Products;

class ProductRepository
{
    public function __construct(private PDO $pdo) {}

    public function listaProdutos(): array
    {
        $sql = "SELECT * FROM produtos ORDER BY id_prod DESC";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }


    public function contaProdutosAtivos(): int
    {
        $sql = "SELECT COUNT(*) FROM produtos WHERE ativo_prod = 1";
        return (int) $this->pdo->query($sql)->fetchColumn();
    }

    public function contaProdutosInativos(): int
    {
        $sql = "SELECT COUNT(*) FROM produtos WHERE ativo_prod = 0";
        return (int) $this->pdo->query($sql)->fetchColumn();
    }

    public function contaProdutos(): int
    {
        $sql = "SELECT COUNT(*) FROM produtos;";
        return (int) $this->pdo->query($sql)->fetchColumn();
    }

    public function contaDestaques(): int
    {
        $sql = "SELECT COUNT(*) FROM produtos WHERE destaque_prod = 1;";
        return (int) $this->pdo->query($sql)->fetchColumn();
    }

    public function contaNovidades(): int
    {
        $sql = "SELECT COUNT(*) FROM produtos WHERE novidade_prod = 1;";
        return (int) $this->pdo->query($sql)->fetchColumn();
    }
    /**
     * Produtos para a vitrine pública (somente ativos).
     */
    public function listaProdutosAtivos(): array
    {
        $sql = "SELECT * FROM produtos WHERE ativo_prod = 1 ORDER BY atualizado_em_prod DESC LIMIT 7";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    public function atualizadosRecentemente(): array
    {
        $sql = "SELECT * FROM produtos WHERE ativo_prod = 1 ORDER BY id_prod DESC";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    public function listaPulseiras(): array
    {
        $sql = "SELECT * FROM produtos WHERE ativo_prod = 1 AND categoria_prod = 'pulseiras'";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    public function listaAneis(): array
    {
        $sql = "SELECT * FROM produtos WHERE ativo_prod = 1 AND categoria_prod = 'aneis'";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    public function listaColares(): array
    {
        $sql = "SELECT * FROM produtos WHERE ativo_prod = 1 AND categoria_prod = 'colares'";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    public function listaBrincos(): array
    {
        $sql = "SELECT * FROM produtos WHERE ativo_prod = 1 AND categoria_prod = 'brincos'";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    public function listaPorCategoria(string $categoria): array
    {
        $sql = "SELECT * FROM produtos
                WHERE categoria_prod = :categoria AND ativo_prod = 1
                ORDER BY id_prod DESC";
        $statement = $this->pdo->prepare($sql);
        $statement->bindValue(':categoria', $categoria);
        $statement->execute();

        return array_map([Products::class, 'fromArray'], $statement->fetchAll(PDO::FETCH_ASSOC));
    }

    public function listaDestaques(): array
    {
        $sql = "SELECT * FROM produtos
                WHERE ativo_prod = 1 AND destaque_prod = 1
                ORDER BY id_prod DESC";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    public function listaNovidades(): array
    {
        $sql = "SELECT * FROM produtos
                WHERE ativo_prod = 1 AND novidade_prod = 1
                ORDER BY id_prod DESC";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);

        return array_map([Products::class, 'fromArray'], $rows);
    }

    /**
     * Monta o objeto a partir do $_POST (e $_FILES) de um formulário.
     * Se nenhuma imagem nova for enviada, usa 'imagem_atual' (útil na edição).
     */
    public function formarObjeto(array $post): Products
    {
        $imagem = $_FILES['url_imagem_prod']['name'] ?? '';
        if ($imagem === '') {
            $imagem = $post['imagem_atual'] ?? '';
        }

        $promocional = $post['preco_promocional_prod'] ?? '';

        return new Products(
            isset($post['id_prod']) && $post['id_prod'] !== '' ? (int) $post['id_prod'] : null,
            trim($post['nome_prod']),
            $post['categoria_prod'],
            (float) $post['preco_prod'],
            $imagem,
            $this->textoOuNull($post['subcategoria_prod'] ?? null),
            $this->textoOuNull($post['modelo_prod'] ?? null),
            $this->textoOuNull($post['descricao_prod'] ?? null),
            $this->textoOuNull($post['cuidados_prod'] ?? null),
            $promocional !== '' ? (float) $promocional : null,
            isset($post['exibir_preco_prod']),
            isset($post['sob_consulta_prod']),
            isset($post['ativo_prod']),
            isset($post['destaque_prod']),
            isset($post['novidade_prod'])
        );
    }

    public function selecionaProduto(int $id): ?Products
    {
        $sql = "SELECT * FROM produtos WHERE id_prod = :id_prod";
        $statement = $this->pdo->prepare($sql);
        $statement->bindValue(':id_prod', $id, PDO::PARAM_INT);
        $statement->execute();

        $data = $statement->fetch(PDO::FETCH_ASSOC);

        return $data ? Products::fromArray($data) : null;
    }

    public function adicionaProduto(Products $product): int
    {
        $sql = "INSERT INTO produtos
                    (nome_prod, categoria_prod, subcategoria_prod, modelo_prod,
                     descricao_prod, cuidados_prod, preco_prod, preco_promocional_prod,
                     exibir_preco_prod, sob_consulta_prod, url_imagem_prod,
                     ativo_prod, destaque_prod, novidade_prod)
                VALUES
                    (:nome, :categoria, :subcategoria, :modelo,
                     :descricao, :cuidados, :preco, :preco_promocional,
                     :exibir_preco, :sob_consulta, :imagem,
                     :ativo, :destaque, :novidade)";

        $statement = $this->pdo->prepare($sql);
        $this->bindCampos($statement, $product);
        $statement->execute();

        return (int) $this->pdo->lastInsertId();
    }

    public function atualizarProduto(int $id, array $d): bool
    {
        $sql = "UPDATE produtos SET
            nome_prod = :nome,
            categoria_prod = :categoria,
            subcategoria_prod = :subcategoria,
            modelo_prod = :modelo,
            descricao_prod = :descricao,
            cuidados_prod = :cuidados,
            preco_prod = :preco,
            preco_promocional_prod = :promocional,
            exibir_preco_prod = :exibir_preco,
            sob_consulta_prod = :sob_consulta,
            url_imagem_prod = COALESCE(:imagem, url_imagem_prod),
            ativo_prod = :ativo,
            destaque_prod = :destaque,
            novidade_prod = :novidade,
            atualizado_em_prod = NOW()
          WHERE id_prod = :id";

        $stmt = $this->pdo->prepare($sql);
        foreach ($d as $chave => $valor) {
            $stmt->bindValue(':' . $chave, $valor);
        }
        $stmt->bindValue(':id', $id, PDO::PARAM_INT);
        return $stmt->execute();
    }

    public function deletaProduto(int $id): void
    {
        $sql = "DELETE FROM produtos WHERE id_prod = :id_prod";
        $statement = $this->pdo->prepare($sql);
        $statement->bindValue(':id_prod', $id, PDO::PARAM_INT);
        $statement->execute();
    }

    /**
     * Vincula os parâmetros comuns ao INSERT e ao UPDATE.
     */
    private function bindCampos(PDOStatement $statement, Products $product): void
    {
        $statement->bindValue(':nome', $product->getNome());
        $statement->bindValue(':categoria', $product->getCategoria());
        $statement->bindValue(':subcategoria', $product->getSubcategoria(), $this->tipoNulo($product->getSubcategoria()));
        $statement->bindValue(':modelo', $product->getModelo(), $this->tipoNulo($product->getModelo()));
        $statement->bindValue(':descricao', $product->getDescricao(), $this->tipoNulo($product->getDescricao()));
        $statement->bindValue(':cuidados', $product->getCuidados(), $this->tipoNulo($product->getCuidados()));
        $statement->bindValue(':preco', $product->getPreco());
        $statement->bindValue(':preco_promocional', $product->getPrecoPromocional(), $this->tipoNulo($product->getPrecoPromocional()));
        $statement->bindValue(':exibir_preco', (int) $product->isExibirPreco(), PDO::PARAM_INT);
        $statement->bindValue(':sob_consulta', (int) $product->isSobConsulta(), PDO::PARAM_INT);
        $statement->bindValue(':imagem', $product->getImagem());
        $statement->bindValue(':ativo', (int) $product->isAtivo(), PDO::PARAM_INT);
        $statement->bindValue(':destaque', (int) $product->isDestaque(), PDO::PARAM_INT);
        $statement->bindValue(':novidade', (int) $product->isNovidade(), PDO::PARAM_INT);
    }

    private function tipoNulo(mixed $valor): int
    {
        return $valor === null ? PDO::PARAM_NULL : PDO::PARAM_STR;
    }

    private function textoOuNull(?string $valor): ?string
    {
        $valor = $valor === null ? null : trim($valor);
        return ($valor === '' || $valor === null) ? null : $valor;
    }
}
