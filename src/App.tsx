import ProductLayout from './components/ProductLayout';
import ShopHeader from './components/ShopHeader';
import ProductCard from './components/ProductCard';
import './App.css';

// Kamida 6 ta mahsulot - 8 ta!
// Har birida kerakli maydonlar bor (id, nomi, narxi, tavsifi, rasmUrl, kategoriya, sotuvda)
const MAHSULOTLAR = [
  {
    id: 1,
    nomi: "MacBook Pro 14",
    narxi: 2399,
    tavsifi: "M3 Pro chip, 18GB RAM, 512GB SSD",
    rasmUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400",
    kategoriya: "Noutbuklar",
    sotuvda: true
  },
  {
    id: 2,
    nomi: "iPhone 15 Pro",
    narxi: 999,
    tavsifi: "Titanium, A17 Pro chip, 256GB",
    rasmUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400",
    kategoriya: "Telefonlar",
    sotuvda: true
  },
  {
    id: 3,
    nomi: "Samsung Galaxy S24",
    narxi: 1199,
    tavsifi: "Snapdragon 8 Gen 3, 256GB",
    rasmUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
    kategoriya: "Telefonlar",
    sotuvda: true
  },
  {
    id: 4,
    nomi: "iPad Air",
    narxi: 599,
    tavsifi: "M1 chip, 64GB, 10.9 dyum",
    rasmUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
    kategoriya: "Planshetlar",
    sotuvda: false
  },
  {
    id: 5,
    nomi: "AirPods Pro",
    narxi: 249,
    tavsifi: "Shovqin o'chirish, MagSafe",
    rasmUrl: "https://images.unsplash.com/photo-1603351154351-5e2d0600bb77?w=400",
    kategoriya: "Aksessuarlar",
    sotuvda: true
  },
  {
    id: 6,
    nomi: "Apple Watch Series 9",
    narxi: 399,
    tavsifi: "Always-On displey, EKG",
    rasmUrl: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400",
    kategoriya: "Aksessuarlar",
    sotuvda: true
  },
  {
    id: 7,
    nomi: "Dell XPS 15",
    narxi: 1899,
    tavsifi: "Intel i9, 32GB RAM, RTX 4060",
    rasmUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400",
    kategoriya: "Noutbuklar",
    sotuvda: true
  },
  {
    id: 8,
    nomi: "PlayStation 5",
    narxi: 499,
    tavsifi: "4K gaming, 825GB SSD",
    rasmUrl: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400",
    kategoriya: "O'yinlar",
    sotuvda: false
  }
];

const App = () => {
  return (
    <ProductLayout>
      <ShopHeader 
        dokonNomi="TechShop" 
        slogan="Zamonaviy texnologiyalar do'koni" 
        mahsulotlarSoni={MAHSULOTLAR.length} 
      />

      {/* .map() to'g'ri ishlatilgan */}
      <div className="products-grid">
        {MAHSULOTLAR.map((mahsulot) => (
          <ProductCard
            key={mahsulot.id}     // ✅ MUHIM: key prop berilgan!
            nomi={mahsulot.nomi}
            narxi={mahsulot.narxi}
            tavsifi={mahsulot.tavsifi}
            rasmUrl={mahsulot.rasmUrl}
            kategoriya={mahsulot.kategoriya}
            sotuvda={mahsulot.sotuvda}
          />
        ))}
      </div>
    </ProductLayout>
  );
};

export default App;