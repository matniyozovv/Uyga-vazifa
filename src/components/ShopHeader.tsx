// Props interfeysi
interface ShopHeaderProps {
  dokonNomi: string;
  slogan: string;
  mahsulotlarSoni: number;
}

// Props destructuring
const ShopHeader = ({ dokonNomi, slogan, mahsulotlarSoni }: ShopHeaderProps) => {
  return (
    <div className="shop-header">
      <div className="shop-info">
        <h2 className="shop-name">{dokonNomi}</h2>     {/* Nom ko'rinadi */}
        <p className="shop-slogan">{slogan}</p>        {/* Slogan ko'rinadi */}
      </div>
      <div className="shop-stats">
        <span className="product-count">
          Mahsulotlar soni: <strong>{mahsulotlarSoni}</strong>   {/* Soni ko'rinadi */}
        </span>
      </div>
    </div>
  );
};

export default ShopHeader;