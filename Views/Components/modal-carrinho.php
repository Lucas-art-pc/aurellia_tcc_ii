<div class="cart-overlay" id="cartOverlay" aria-hidden="true"></div>
<aside
  class="cart-panel"
  id="cartPanel"
  role="dialog"
  aria-modal="true"
  aria-labelledby="cartTitle"
  aria-hidden="true">
  <div class="cart-header">
    <div>
      <span class="eyebrow">— Sua seleção</span>
      <h2 id="cartTitle">Meu <em>carrinho</em></h2>
    </div>
    <button class="cart-close" id="cartClose" aria-label="Fechar sacola">
      ×
    </button>
  </div>
  <div class="cart-items" id="cartItems"></div>
  <div class="cart-empty" id="cartEmpty">
    <p>Carrinho vazio</p>
    <button class="btn btn-gold" id="continueShopping">
      Continuar comprando
    </button>
  </div>
  <div class="cart-footer" id="cartFooter">
    <div class="cart-total">
      <span>Total</span><strong id="cartTotal">R$ 0,00</strong>
    </div>
    <button class="btn btn-gold full" id="checkoutBtn">
      Finalizar pelo WhatsApp →
    </button>
  </div>
</aside>
<div
  class="cart-toast"
  id="cartFeedback"
  role="status"
  aria-live="polite"
  aria-atomic="true"></div>


<?php
$usuario = isset($_SESSION['id_user'])
  ? ['id' => $_SESSION['id_user'], 'name' => $_SESSION['name_user']]
  : null;
?>
<script>
  window.USUARIO = <?= json_encode($usuario, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
</script>
<script src="js/script.js"></script>