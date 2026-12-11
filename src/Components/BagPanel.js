// Painel do saco: aparece quando isOpen é true
export default function BagPanel({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <aside
      className="bag-panel"
      style={{ position: 'fixed', top: 0, right: 0, width: 320, height: '100vh', background: 'white', borderLeft: '1px solid black', padding: 24, zIndex: 10 }}
    >
      <button onClick={onClose}>✕</button>
      <h2>Bag</h2>
    </aside>
  );
}