import { RotateCcw, UtensilsCrossed } from 'lucide-react';
import FoodCard from './FoodCard';

// Responsive grid container that renders filtered FoodCard items or an empty-search fallback.
function FoodMenu({
  foods,
  favorites,
  cartItems,
  userRatings,
  onAddToCart,
  onToggleFavorite,
  onRateFood,
  onResetFilters,
}) {
  // Show an empty state with a Reset Filters button when no dishes match.
  if (foods.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon" aria-hidden="true">
          <UtensilsCrossed size={38} strokeWidth={1.6} />
        </div>
        <h3>No matching dishes found</h3>
        <p>Try a different food name or switch back to another category.</p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onResetFilters}
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>Reset Filters</span>
        </button>
      </div>
    );
  }

  return (
    <section className="food-menu-grid" aria-label="Food menu list">
      {foods.map((food) => {
        // Look up whether this dish is already in the cart so FoodCard can show its current quantity.
        const cartEntry = cartItems.find((item) => item.id === food.id);
        return (
          <FoodCard
            key={food.id}
            food={food}
            isFavorite={favorites.includes(food.id)}
            cartQuantity={cartEntry ? cartEntry.quantity : 0}
            userRating={userRatings[food.id]}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
            onRateFood={onRateFood}
          />
        );
      })}
    </section>
  );
}

export default FoodMenu;
