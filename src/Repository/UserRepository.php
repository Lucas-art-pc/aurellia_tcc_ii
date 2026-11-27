<?php

namespace Usuario\Tcc\Repository;

use PDO;

class UserRepository
{
  private PDO $pdo;

  public function __construct(PDO $pdo)
  {
    $this->pdo = $pdo;
  }

  public function buscarPorEmail(string $email): ?array
  {
    $sql = "SELECT * FROM users WHERE email_user = :email";
    $stmt = $this->pdo->prepare($sql);
    $stmt->bindValue(':email', $email);
    $stmt->execute();

    $admin = $stmt->fetch(PDO::FETCH_ASSOC);

    return $admin ?: null;
  }

  public function criar(string $nome, string $email, string $type, string $password): int|false
  {
    $sql = "INSERT INTO users (name_user, email_user, type_user, password_user)
          VALUES (:nome, :email, :type, :senha)";
    $stmt = $this->pdo->prepare($sql);
    $stmt->bindValue(':nome', $nome);
    $stmt->bindValue(':email', $email);
    $stmt->bindValue(':type', $type);
    $stmt->bindValue(':senha', $password);

    return $stmt->execute() ? (int) $this->pdo->lastInsertId() : false;
  }
}
