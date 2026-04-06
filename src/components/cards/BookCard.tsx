import { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { HeartOutlined, HeartFilled, StarFilled } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { BiRupee } from "react-icons/bi";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { isLoggedIn } from "../../utils/auth";
import { addToCartApi } from "../../api/cartService";
import { addGuestCart } from "../../api/guestCartService";
import {
  addWishlistApi,
  wishlistExistsApi,
  removeWishlistApi,
} from "../../api/wishlistService";

interface Book {
  id: number;
  title: string;
  slug: string;
  author: string;
  price: number;
  salePrice: number;
  coverImage: string;
  rating: number;
}

interface Props {
  book: Book;
  onAddToCart?: () => void;
}

const BookCard: React.FC<Props> = ({ book, onAddToCart }) => {
  const [isFav, setIsFav] = useState(false);
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();

  /* 🔐 CHECK WISHLIST */
  useEffect(() => {
    if (!isLoggedIn()) return;

    wishlistExistsApi(book.id)
      .then(res => setIsFav(res.data === true))
      .catch(() => setIsFav(false));
  }, [book.id]);

  /* ❤️ TOGGLE WISHLIST */
  const toggleWishlist = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn()) {
      toast.info("Please login to use wishlist ❤️");
      navigate("/login");
      return;
    }

    try {
      if (isFav) {
        await removeWishlistApi(book.id);
        setIsFav(false);
        toast.success("Removed from wishlist");
      } else {
        await addWishlistApi(book.id);
        setIsFav(true);
        toast.success("Added to wishlist ❤️");
      }
    } catch {
      toast.error("Wishlist update failed");
    }
  };

  /* 🛒 ADD TO CART */
  const handleAddToCart = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    if (adding) return;
    setAdding(true);

    try {
      if (!isLoggedIn()) {
        addGuestCart({
          book_id: book.id,
          title: book.title,
          coverImage: book.coverImage,
          price: book.salePrice,
        });
        toast.success("Added to cart 🛒");
      } else {
        await addToCartApi(book.id);
        toast.success("Book added to cart 🛒");
      }

      onAddToCart?.();
      window.dispatchEvent(new Event("cart-updated"));
    } catch {
      toast.error("Add to cart failed");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="item-card">
      {/* IMAGE */}
      <div className="item-img">
        <Link to={`/books/${book.slug}`}>
          <img src={book.coverImage} alt={book.title} />
        </Link>

        <Button
          type="button"
          className="favourite-icon"
          onClick={toggleWishlist}
        >
          {isFav ? <HeartFilled /> : <HeartOutlined />}
        </Button>
      </div>

      {/* CONTENT */}
      <div className="item-content">
        <ul className="total-rating d-none">
          {[...Array(5)].map((_, i) => (
            <li key={i}>
              <StarFilled
                className={i < Math.round(book.rating) ? "active" : ""}
              />
            </li>
          ))}
        </ul>

        <Link className="card-title" to={`/books/${book.slug}`}>
          {book.title}
        </Link>

        <h6>Author: {book.author}</h6>

        <div className="item-price">
          <BiRupee />{book.salePrice}
          <span className="discounted-price">
            <BiRupee />{book.price}
          </span>
        </div>

        <Button
          className="btn btn-primary rounded"
          disabled={adding}
          onClick={handleAddToCart}
        >
          {adding ? "Adding..." : "Add To Cart"}
        </Button>
      </div>
    </div>
  );
};

export default BookCard;
