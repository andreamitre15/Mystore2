import { products } from "./data/products";

import ProductList from "./components/ProductList";
import Navbar from "./components/Navbar.jsx";
import GrinBg from "./components/GrinBg.jsx";
import Footer from "./components/Footer.jsx";
import ProductListContainer from "./components/ProductListContainer.jsx";

function App() {
  return (
    <div>
      <Navbar />
      <GrinBg>
        <main className="flex-1 p-6">
          <div className="drawer">
            <input id="my-drawer-1" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content">
              {/* Page content here */}
              <label htmlFor="my-drawer-1" className="btn drawer-button">
                Categorías
              </label>
            </div>
            <div className="drawer-side">
              <label
                htmlFor="my-drawer-1"
                aria-label="close sidebar"
                className="drawer-overlay"
              ></label>
              <ul className="menu bg-base-200 min-h-full w-80 p-4">
                {/* Sidebar content here */}
                <li>
                  <a>Categoria A</a>
                </li>
                <li>
                  <a>Categoria B</a>
                </li>
              </ul>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Product Catalog
          </h1>
          {/* <ProductList products={products} /> */}
          <ProductListContainer />
        </main>
      </GrinBg>
      <Footer />
    </div>
  );
}

export default App;
