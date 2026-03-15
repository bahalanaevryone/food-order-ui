function Cart({ cart, removeItem, updateQuantity }) {
  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">

          <p>{item.name}</p>

          <button onClick={() => updateQuantity(item.id, -1)}>
            -
          </button>

          <span>{item.quantity}</span>

          <button onClick={() => updateQuantity(item.id, 1)}>
            +
          </button>

          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>

        </div>
      ))}
    </div>
  );
}

export default Cart;