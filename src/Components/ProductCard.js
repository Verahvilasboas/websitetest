import { useState } from 'react';


// Cartão de um vestido: foto, etiqueta, nome, preço, cores e botão "+"

const getHex = (name, colorOptions) => {
const color = colorOptions.find((c) => c.name === name);
return color ? color.hex : "#cccccc"; 

};


export default function ProductCard({ dress, stockLeft, onAdd, colorOptions }) {
  // se a foto não existir, mostramos o bloco de cor
  const [imageFailed, setImageFailed] = useState(false);

  let label = '';
  if (stockLeft <= 0) label = 'Sold out';
  else if (stockLeft <= 3) label = 'Few items left';
  else if (dress.isNew) label = 'New';

  return (
    <article className="card">
      <div className="card-image" style={{ background: dress.bg }}>
        {dress.image && !imageFailed && (
          <img src={dress.image} alt={dress.name} onError={() => setImageFailed(true)} />
        )}
      </div>

      <div className="card-info">
        <div className="card-text">
          {label && <p>{label}</p>}
          <p className="card-name">{dress.name}</p>
          <p>{dress.price.toFixed(2)} EUR</p>
        </div>

        <button
          className="add"
          aria-label={`Adicionar ${dress.name} ao saco`}
          disabled={stockLeft <= 0}
          onClick={() => onAdd(dress.id)}
        >
          +
        </button>
      </div>

      {/* map → um quadradinho por cor disponível */}
      {dress.colors.length > 1 && (
        <div className="swatches">
          {dress.colors.map((color) => (
// para a API, O painel de filtros guardava o hex da cor escolhida ('#111111'), mas os vestidos passaram a ter nomes ('Black'). Troquei color.hex por color.name
<span key={color} style={{ background: getHex(color, colorOptions) }} />
          ))}
        </div>
      )}
    </article>
  );
}