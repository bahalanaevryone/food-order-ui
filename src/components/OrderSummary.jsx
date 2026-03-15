function OrderSummary({ cart }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="summary">
      <h2>Order Summary</h2>

      <p>Total Items: {cart.length}</p>

      <p>Total Price: ₱{total}</p>

      <button onClick={() => alert("Order Checked Out!")}>
        Checkout
      </button>
    </div>
  );
}

export default OrderSummary;