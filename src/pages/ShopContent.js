// O ShopContent desenha a loja. Recebe os dados da API (do ShopPage) por props.
import { useState } from 'react';
import Sidebar from '../Components/SideBar';
import TopRight from '../Components/TopRight';
import ProductGrid from '../Components/ProductGrid';
import FilterPanel from '../Components/FilterPanel';
import BagPanel from '../Components/BagPanel';

export default function ShopContent({ categories, colorOptions, sizeOptions, styleOptions, vestidos }) {
  // ---------- Preços (para o filtro de preço) ----------
  // map → só os preços; Math.min/max com "..." dá o mais barato e o mais caro
  const prices = vestidos.map((d) => d.price);
  const MIN_PRICE = Math.min(...prices);
  const MAX_PRICE = Math.max(...prices);

  const emptyFilters = {
    sortBy: 'none',
    colors: [],
    sizes: [],
    styles: [],
    priceMin: MIN_PRICE,
    priceMax: MAX_PRICE,
  };

  // ---------- Estados ----------
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [view, setView] = useState(3);
  const [bag, setBag] = useState([]); // ids dos vestidos no saco
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState(emptyFilters);
  const [bagOpen, setBagOpen] = useState(false); // o saco está aberto?
  const [orderDone, setOrderDone] = useState(false); // a compra já foi feita?

  // ---------- Stock ----------
  // quantas peças ainda há (stock menos as que já estão no saco)
  const getStockLeft = (dress) =>
    dress.stock - bag.filter((id) => id === dress.id).length;

  // ---------- Filtros e ordenação ----------
  // filter → categoria, pesquisa, preço, cores, tamanhos e estilo
  const filteredVestidos = vestidos
    .filter((d) => activeCategory === 'all' || d.categories.includes(activeCategory))
    .filter((d) => d.name.toLowerCase().includes(search.trim().toLowerCase()))
    .filter((d) => d.price >= filters.priceMin && d.price <= filters.priceMax)
    // some → o vestido tem pelo menos uma das cores / tamanhos escolhidos?
    .filter((d) => filters.colors.length === 0 || d.colors.some((c) => filters.colors.includes(c)))
    .filter((d) => filters.sizes.length === 0 || d.sizes.some((s) => filters.sizes.includes(s)))
    .filter((d) => filters.styles.length === 0 || filters.styles.includes(d.style));

  // sort → ordena (usamos [...] para não mexer no array original)
  const sortedVestidos = [...filteredVestidos].sort((a, b) => {
    if (filters.sortBy === 'asc') return a.price - b.price;
    if (filters.sortBy === 'desc') return b.price - a.price;
    if (filters.sortBy === 'new') return Number(b.isNew) - Number(a.isNew);
    return 0;
  });

  // quantos filtros estão ativos (aparece como "Filters (2)")
  const activeFilterCount =
    (filters.sortBy !== 'none' ? 1 : 0) +
    filters.colors.length +
    filters.sizes.length +
    filters.styles.length +
    (filters.priceMin !== MIN_PRICE || filters.priceMax !== MAX_PRICE ? 1 : 0);

  // some → há alguma peça quase esgotada nesta lista?
  const hasFewItemsLeft = sortedVestidos.some((d) => {
    const left = getStockLeft(d);
    return left > 0 && left <= 3;
  });

  // ---------- Cesto: ações ----------
  // find → vai buscar o vestido pelo id antes de o pôr no saco
  const addToBag = (id) => {
    const dress = vestidos.find((d) => d.id === id);
    if (dress && getStockLeft(dress) > 0) {
      setBag([...bag, id]);
    }
  };

  // remove UMA unidade desse vestido
  const removeFromBag = (id) => {
    const index = bag.indexOf(id);
    setBag(bag.filter((_, position) => position !== index));
  };

  // Eliminar: tira TODAS as unidades desse vestido
  const removeAll = (id) => {
    setBag(bag.filter((x) => x !== id));
  };

  // Continuar: compra só os selecionados; os outros ficam no saco
  const checkout = (ids, isGift) => {
    console.log('Encomenda:', ids, 'Presente:', isGift);
    setBag(bag.filter((id) => !ids.includes(id)));
    setOrderDone(true);
  };

  // ---------- Cesto: dados calculados ----------
  // forEach → soma o total do saco
  let bagTotal = 0;
  bag.forEach((id) => {
    bagTotal += vestidos.find((d) => d.id === id).price;
  });

  // saco agrupado: uma linha por vestido, com a quantidade
  const bagItems = [...new Set(bag)].map((id) => ({
    dress: vestidos.find((d) => d.id === id),
    qty: bag.filter((x) => x === id).length,
  }));

  // Talvez te interesse: 3 vestidos que ainda não estão no saco
  const suggestions = vestidos.filter((d) => !bag.includes(d.id)).slice(0, 3);

  // ---------- O que se desenha ----------
  return (
    <div className="shop">
      <Sidebar
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        view={view}
        onChangeView={setView}
        onOpenFilters={() => setFiltersOpen(!filtersOpen)}
        activeFilterCount={activeFilterCount}
        filtersOpen={filtersOpen}
      />

      <main className="content">
        <div className="status">
          <span>{sortedVestidos.length} items</span>
          {hasFewItemsLeft && <span>Some items are almost sold out</span>}
          {bag.length > 0 && <span>Bag total: {bagTotal.toFixed(2)} EUR</span>}
        </div>

        <ProductGrid
          vestidos={sortedVestidos}
          view={view}
          getStockLeft={getStockLeft}
          onAdd={addToBag}
          colorOptions={colorOptions}
        />
      </main>

      <TopRight
        search={search}
        onSearch={setSearch}
        bagCount={bag.length}
        userName="Vera"
        onOpenBag={() => setBagOpen(!bagOpen)}
      />

      <FilterPanel
        isOpen={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        options={{
          colors: colorOptions,
          sizes: sizeOptions,
          styles: styleOptions,
          minPrice: MIN_PRICE,
          maxPrice: MAX_PRICE,
        }}
        filters={filters}
        onChange={setFilters}
        onClear={() => setFilters(emptyFilters)}
        resultCount={sortedVestidos.length}
      />

      <BagPanel
        isOpen={bagOpen}
        onClose={() => {
          setBagOpen(false);
          setOrderDone(false);
        }}
        items={bagItems}
        suggestions={suggestions}
        onAdd={addToBag}
        onRemove={removeFromBag}
        onRemoveAll={removeAll}
        onCheckout={checkout}
        getStockLeft={getStockLeft}
        orderDone={orderDone}
      />
    </div>
  );
}