// Coluna da direita: pesquisa sublinhada, saco, conta e ajuda

export default function TopRight({ search, onSearch , userName , bagCount, onOpenBag}) {
  return (
//search
    <aside className="top-right">
      <input
        className="search"
        placeholder="SEARCH"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />

      <div className="account">
  <button>{userName}</button>
        <button onClick={onOpenBag}>
          Bag <span className="bag-count">{bagCount}</span>
        </button>
    
      </div>
    </aside>
  );
}