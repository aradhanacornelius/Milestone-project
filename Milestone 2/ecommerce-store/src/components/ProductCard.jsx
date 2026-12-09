
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <div className="product-info">

        <h3>{product.title}</h3>

        <p className="category">
          {product.category}
        </p>

        <p className="price">
          ${product.price.toFixed(2)}
        </p>

        <p className="rating">
          ⭐ {product.rating?.rate || "N/A"}
          {" "}({product.rating?.count || 0} reviews)
        </p>

        <Link
          to={`/product/${product.id}`}
          className="view-button"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default ProductCard;
