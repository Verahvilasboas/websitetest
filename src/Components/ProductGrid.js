import ProductCard from './ProductCard';

// Grelha de produtos. "view" decide quantas colunas:
// 1 → um vestido grande, 2 → duas colunas, 3 → tres colunas
export default function ProductGrid({ vestidos, view, getStockLeft, onAdd, colorOptions }) {
  if (vestidos.length === 0) {
    return <p className="empty">No results</p>;
  }

  // Recebe um vestido e devolve o cartão desse vestido
  function banana(dress) {
    return (
      <ProductCard
        key={dress.id}
        dress={dress}
        stockLeft={getStockLeft(dress)}
        onAdd={onAdd}
        colorOptions={colorOptions}
      />
    );
  }

  return (
    <section className={`grid view-${view}`}>
      {vestidos.map(banana)}
    </section>
  );
}
// fazer o boneco no paint, de pc para data.js. entender todos as passagens que levam o valor do meu data.js para o meu pc.