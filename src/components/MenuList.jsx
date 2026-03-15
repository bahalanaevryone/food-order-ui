import FoodCard from "./FoodCard";

function MenuList({ items, addToCart }) {
  return (
    <div className="menu">
      {items.map((item) => (
        <FoodCard
          key={item.id}
          item={item}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
}

export default MenuList;