import { Heart } from 'lucide-react';

function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  favoriteCount,
}) {
  return (
    <div className="category-filter" role="group" aria-label="Filter by food category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
          onClick={() => onSelectCategory(category)}
          aria-pressed={selectedCategory === category}
        >
          {category}
        </button>
      ))}
      <button
        type="button"
        className={`category-pill category-pill-fav ${
          selectedCategory === 'Favorites' ? 'active' : ''
        }`}
        onClick={() => onSelectCategory('Favorites')}
        aria-pressed={selectedCategory === 'Favorites'}
      >
        <Heart
          size={15}
          aria-hidden="true"
          fill={selectedCategory === 'Favorites' ? 'currentColor' : 'none'}
        />
        <span>Favorites ({favoriteCount})</span>
      </button>
    </div>
  );
}

export default CategoryFilter;
