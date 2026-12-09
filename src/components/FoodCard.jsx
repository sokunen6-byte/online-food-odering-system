import { Heart, Plus, ShoppingBag, Star } from 'lucide-react';

// Inline SVG fallback displayed if a remote food photo fails to load.
const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='260' viewBox='0 0 400 260'%3E%3Crect width='400' height='260' fill='%23f3e8df'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='22' fill='%239a6b4c'%3EDelicious Food%3C/text%3E%3C/svg%3E";

// Single menu card displaying dish photo, availability badge, favorite toggle, 1-5 rating, and Add to Cart action.
function FoodCard({
  food,
  isFavorite,
  cartQuantity,
  userRating,
  onAddToCart,
  onToggleFavorite,
  onRateFood,
}) {
  // Prefer the user's saved rating when present; otherwise show the default dish rating.
  const displayRating = userRating ?? food.rating;

  // Swap broken remote images to the inline SVG fallback and prevent infinite error loops.
  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <article className={`food-card ${!food.available ? 'food-card-unavailable' : ''}`}>
      <div className="food-card-media">
        <img
          src={food.image}
          alt={food.name}
          className="food-card-img"
          loading="lazy"
          onError={handleImageError}
        />
        <span
          className={`badge ${
            food.available ? 'badge-available' : 'badge-unavailable'
          } food-availability-badge`}
        >
          {food.available ? 'Available' : 'Out of Stock'}
        </span>

        <button
          type="button"
          className={`favorite-btn ${isFavorite ? 'is-favorite' : ''}`}
          onClick={() => onToggleFavorite(food.id)}
          aria-label={
            isFavorite
              ? `Remove ${food.name} from favorites`
              : `Add ${food.name} to favorites`
          }
          aria-pressed={isFavorite}
        >
          <Heart
            size={18}
            aria-hidden="true"
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="food-card-body">
        <div className="food-card-meta">
          <span className="food-category-tag">{food.category}</span>
          <span className="food-id-tag">{food.id}</span>
        </div>

        <h3 className="food-card-title">{food.name}</h3>
        <p className="food-card-desc">{food.description}</p>

        {/* Interactive 1-5 star selector that stores the user's rating in localStorage. */}
        <div className="food-rating" aria-label={`Rated ${displayRating.toFixed(1)} out of 5`}>
          <div className="star-group" role="group" aria-label={`Rate ${food.name}`}>
            {[1, 2, 3, 4, 5].map((star) => {
              const isFilled = star <= Math.round(displayRating);
              return (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${isFilled ? 'filled' : ''}`}
                  onClick={() => onRateFood(food.id, star)}
                  aria-label={`Rate ${food.name} ${star} star${star > 1 ? 's' : ''}`}
                >
                  <Star
                    size={15}
                    aria-hidden="true"
                    fill={isFilled ? 'currentColor' : 'none'}
                  />
                </button>
              );
            })}
          </div>
          <span className="rating-value">{displayRating.toFixed(1)}</span>
        </div>

        <div className="food-card-footer">
          <span className="food-price">${food.price.toFixed(2)}</span>

          {/* Disable Add to Cart when a dish is marked unavailable (e.g., Pizza). */}
          <button
            type="button"
            className="btn btn-primary add-to-cart-btn"
            onClick={() => onAddToCart(food)}
            disabled={!food.available}
          >
            {!food.available ? (
              'Unavailable'
            ) : cartQuantity > 0 ? (
              <>
                <Plus size={15} aria-hidden="true" />
                <span>Add More ({cartQuantity})</span>
              </>
            ) : (
              <>
                <ShoppingBag size={15} aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
