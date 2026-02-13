import type { ReactNode } from 'react';

// Children prop interfeysi
interface ProductLayoutProps {
  children: ReactNode;  // Children prop to'g'ri ishlaydi
}

const ProductLayout = ({ children }: ProductLayoutProps) => {
  return (
    <div className="layout">
      {/* Header qismi */}
      <header className="layout-header">
        <div className="header-content">
          <h1>🛍️ TechShop</h1>
          <nav>
            <a href="/">Bosh sahifa</a>
            <a href="/mahsulotlar">Mahsulotlar</a>
            <a href="/aloqa">Aloqa</a>
          </nav>
        </div>
      </header>

      {/* Children prop - asosiy kontent */}
      <main className="layout-main">
        {children}
      </main>

      {/* Footer qismi */}
      <footer className="layout-footer">
        <div className="footer-content">
          <p>© 2024 TechShop. Barcha huquqlar himoyalangan.</p>
          <p>📞 +998 90 123 45 67</p>
        </div>
      </footer>
    </div>
  );
};

export default ProductLayout;