import { useState } from "react";
import { menu } from "./data/menu";
import Navbar from "./components/Navbar";
import MenuList from "./components/MenuList";
import Cart from "./components/Cart";
import OrderSummary from "./components/OrderSummary";

function App() {

  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const addToCart = (item) => {
    const exist = cart.find((i) => i.id === item.id);

    if (exist) {
      setCart(
        cart.map((i) =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, value) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + value }
          : item
      )
    );
  };

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <Navbar search={search} setSearch={setSearch} />

      <div className="main-layout">

        <MenuList items={filteredMenu} addToCart={addToCart} />

        <div className="right-panel">

          <Cart
            cart={cart}
            removeItem={removeItem}
            updateQuantity={updateQuantity}
          />

          <OrderSummary cart={cart} />

        </div>

      </div>

    </div>
  );
}

export default App;