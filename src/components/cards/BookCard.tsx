import React, { useEffect, useState } from 'react';
import { Button } from "react-bootstrap";
import { HeartOutlined, HeartFilled, StarFilled } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { BiRupee } from 'react-icons/bi';

import { addToCartApi } from "../../api/cartService";
import { addGuestCart } from "../../api/guestCartService";
import {
  addWishlistApi,
  wishlistExistsApi,
  removeWishlistApi,
} from "../../api/wishlistService";

interface Props {
  book: {
    id: number;
    title: string;
    slug: string;
    author: string;
    price: number;
    salePrice: number;
    coverImage: string;
    rating: number;
    wishlistId?: number;
  };
  onAddToCart?: () => void; // <-- new prop
}

const BookCard: React.FC<Props> = ({ book, onAddToCart }) => {
  const [isFav, setIsFav] = useState(false);
  const isLoggedIn = !!localStorage.getItem("token");
  console.log('--Login Status--',isLoggedIn);
  useEffect(() => {
    if (isLoggedIn) {
      wishlistExistsApi(book.id).then(res => setIsFav(res.data === true));
    }
  }, [book.id]);

  const toggleWishlist = async () => {
    if (!isLoggedIn) {
      alert("Please login to use wishlist");
      return;
    }

    if (isFav) {
      if (book.wishlistId) await removeWishlistApi(book.wishlistId);
      setIsFav(false);
    } else {
      await addWishlistApi(book.id);
      setIsFav(true);
    }
  };

  const handleAddToCart = async () => {
    try {
      if (isLoggedIn) {
        await addToCartApi(book.id);
      } else {
        // Omit quantity here is correct for your GuestCartItem type
        addGuestCart({ book_id: book.id, title: book.title, coverImage: book.coverImage, price: book.salePrice });
      }
      alert("Added to cart");

      // Call the callback to refresh cart page
      if (onAddToCart) onAddToCart();

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="item-card">
      <div className="item-img">
        <Link to={`/books/${book.slug}`}>
          <img src={book.coverImage} alt={book.title} />
        </Link>

        <Button className="favourite-icon" onClick={toggleWishlist}>
          {isFav ? <HeartFilled /> : <HeartOutlined />}
        </Button>
      </div>

      <div className="item-content">
        <ul className="total-rating">
          {[...Array(5)].map((_, i) => (
            <li key={i}>
              <StarFilled className={i < Math.round(book.rating) ? "active" : ""} />
            </li>
          ))}
        </ul>

        <Link className="card-title" to={`/books/${book.slug}`}>
          {book.title}
        </Link>

        <h6>Author: {book.author}</h6>

        <div className="item-price">
          <BiRupee /> {book.salePrice}
          <span className="discounted-price">
            <BiRupee /> {book.price}
          </span>
        </div>

        <Button className="btn btn-primary rounded" onClick={handleAddToCart}>
          Add To Cart
        </Button>
      </div>
    </div>
  );
};

export default BookCard;