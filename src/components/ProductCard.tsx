// Interface ishlatilgan - BARCHA PROPSLAR
interface ProductCardProps {
  nomi: string;
  narxi: number;
  tavsifi: string;
  rasmUrl: string;
  kategoriya: string;
  sotuvda: boolean;
}

// Destructuring ishlatilgan
const ProductCard = ({
  nomi,
  narxi,
  tavsifi,
  rasmUrl,
  kategoriya,
  sotuvda
}: ProductCardProps) => {
  return (
    <div className={`product-card ${!sotuvda ? 'out-of-stock' : ''}`}>
      {/* Rasm */}
      <div className="card-image">
        <img src={rasmUrl} alt={nomi} />
        <span className="category">{kategoriya}</span>
      </div>
      
      {/* Ma'lumotlar - BARCHA PROPSLAR KO'RSATILADI */}
      <div className="card-content">
        <h3 className="title">{nomi}</h3>
        <p className="description">{tavsifi}</p>
        <div className="price-row">
          <span className="price">${narxi}</span>
          <span className={`status ${sotuvda ? 'in-stock' : 'out-stock'}`}>
            {sotuvda ? 'Sotuvda mavjud' : 'Tugagan'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;