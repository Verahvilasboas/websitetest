import { useState } from 'react';

// Painel do saco: quantidades, seleção, presente e sugestões
export default function BagPanel({
  isOpen,
  onClose,
  items,
  suggestions,
  onAdd,
  onRemove,
  onRemoveAll,
  onCheckout,
  getStockLeft,
  orderDone,
}) {
  // ids DESMARCADOS: assim, tudo o que entra no saco começa marcado
  const [unselected, setUnselected] = useState([]);
  // a encomenda é para presente?
  const [isGift, setIsGift] = useState(false);

  if (!isOpen) return null;

  const isSelected = (id) => !unselected.includes(id);

  // marca ou desmarca um vestido
  const toggleSelect = (id) => {
    if (isSelected(id)) {
      setUnselected([...unselected, id]);
    } else {
      setUnselected(unselected.filter((x) => x !== id));
    }
  };

  // só os selecionados contam para o total e para o "Continuar"
  const selectedItems = items.filter((item) => isSelected(item.dress.id));
  const selectedTotal = selectedItems.reduce((sum, item) => sum + item.dress.price * item.qty, 0);
  const selectedCount = selectedItems.reduce((sum, item) => sum + item.qty, 0);

  const handleCheckout = () => {
    onCheckout(selectedItems.map((item) => item.dress.id), isGift);
    setIsGift(false);
  };

  const row = { display: 'flex', alignItems: 'center', gap: 12 };
  const linkButton = { background: 'none', border: 'none', padding: 0, cursor: 'pointer', textDecoration: 'underline' };

  return (
    <aside
      className="bag-panel"
      style={{ position: 'fixed', top: 0, right: 0, width: 520, height: '100vh', background: 'white', borderLeft: '1px solid black', padding: 24, zIndex: 10, overflowY: 'auto', textTransform: 'uppercase', fontSize: 14 }}
    >
      <div style={{ ...row, justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0, fontSize: 16 }}> Bag ({items.reduce((sum, item) => sum + item.qty, 0)})</h2>
        <button onClick={onClose} style={linkButton} aria-label="Fechar">✕</button>
      </div>

      {orderDone ? (
        <p style={{ marginTop: 32 }}>Obrigada pela compra!</p>
      ) : items.length === 0 ? (
        <p style={{ marginTop: 32 }}>O cesto está vazio</p>
      ) : (
        <>
          {/* Artigos */}
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 24 }}>
            {items.map((item) => (
              <li key={item.dress.id} style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                <img
                  src={item.dress.image}
                  alt={item.dress.name}
                  style={{ width: 140, height: 187, objectFit: 'cover', background: item.dress.bg }}
                />

                <div style={{ flex: 1 }}>
                  <label style={{ ...row, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={isSelected(item.dress.id)}
                      onChange={() => toggleSelect(item.dress.id)}
                    />
                    {item.dress.name}
                  </label>

                  <p>{item.dress.price.toFixed(2)} EUR</p>

                  {/* Quantidade − 1 + */}
                  <div style={row}>
                    <button onClick={() => onRemove(item.dress.id)} style={linkButton} aria-label="Menos um">−</button>
                    <span>{item.qty}</span>
                    <button
                      onClick={() => onAdd(item.dress.id)}
                      disabled={getStockLeft(item.dress) <= 0}
                      style={linkButton}
                      aria-label="Mais um"
                    >
                      +
                    </button>
                  </div>

                  <button onClick={() => onRemoveAll(item.dress.id)} style={{ ...linkButton, marginTop: 12 }}>
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Presente */}
          <div style={{ ...row, marginBottom: 24 }}>
            <span>Queres a tua encomenda como presente?</span>
            <button onClick={() => setIsGift(!isGift)} style={linkButton}>
              {isGift ? 'Remover' : 'Adicionar'}
            </button>
          </div>
          {isGift && <p>✓ Embrulho de presente adicionado</p>}

          {/* Total e Continuar */}
          <div style={{ borderTop: '1px solid black', paddingTop: 16, marginBottom: 32 }}>
            <div style={{ ...row, justifyContent: 'space-between' }}>
              <span>Total</span>
              <span>{selectedTotal.toFixed(2)} EUR</span>
            </div>
            <p style={{ textTransform: 'none' }}>* IVA incluído</p>
            <button
              onClick={handleCheckout}
              disabled={selectedCount === 0}
              style={{ width: '100%', padding: 16, background: 'black', color: 'white', border: 'none', cursor: 'pointer', textTransform: 'uppercase', opacity: selectedCount === 0 ? 0.4 : 1 }}
            >
              Continuar ({selectedCount})
            </button>
          </div>
        </>
      )}

      {/* Talvez te interesse */}
      {!orderDone && suggestions.length > 0 && (
        <>
          <h3 style={{ fontSize: 16, fontWeight: 400 }}>Talvez te interesse</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {suggestions.map((dress) => (
              <li key={dress.id} style={{ ...row, justifyContent: 'space-between', marginBottom: 12 }}>
                <span>{dress.name} · {dress.price.toFixed(2)} EUR</span>
                <button onClick={() => onAdd(dress.id)} disabled={getStockLeft(dress) <= 0} style={linkButton}>
                  + Adicionar
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  );
}