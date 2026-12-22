// Painel do saco: aparece quando isOpen é true
export default function BagPanel({ isOpen, onClose, items, total, onRemove, onCheckout, orderDone }) {
  if (!isOpen) return null;

  return (
    <aside
      className="bag-panel"
      style={{ position: 'fixed', top: 0, right: 0, width: 320, height: '100vh', background: 'white', borderLeft: '1px solid black', padding: 24, zIndex: 10, overflowY: 'auto' }}
    >
      <button onClick={onClose}>✕</button>
      <h2>Bag</h2>

      {/* Depois do checkout: mensagem de agradecimento */}
      {orderDone ? (
        <p>Obrigada pela compra!</p>
      ) : items.length === 0 ? (
        /* Saco vazio */
        <p>O saco está vazio</p>
      ) : (
        /* Saco com vestidos */
        <>
          <ul>
            {items.map((item) => (
              <li key={item.dress.id}>
                {item.dress.name} x{item.qty} · {(item.dress.price * item.qty).toFixed(2)} EUR
                <button onClick={() => onRemove(item.dress.id)}>Remove</button>
              </li>
            ))}
          </ul>

          <p>Total: {total.toFixed(2)} EUR</p>

          <button onClick={onCheckout}>Checkout</button>
        </>
      )}
    </aside>
  );
}