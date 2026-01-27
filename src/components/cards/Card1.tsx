import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { HeartOutlined, HeartFilled, StarFilled } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { BiRupee } from "react-icons/bi";

import { addToCartApi } from "../../api/cartService";
import { addGuestCart } from "../../api/guestCartService";
import { addWishlistApi, wishlistExistsApi, removeWishlistApi } from "../../api/wishlistService";

interface BookProps {
  id: number;
  title: string;
  slug?: string;
  author?: string;
  price: number;
  salePrice?: number;
  coverImage?: string;
  rating?: number;
  wishlistId?: number;
}

interface Props {
  book?: BookProps;
}

const Card1: React.FC<Props> = ({ book }) => {
  const [isFav, setIsFav] = useState(false);

  // Safety: if no book, render nothing
  if (!book) return null;

  const isLoggedIn = !!localStorage.getItem("token");

  // -----------------------------
  // CHECK WISHLIST STATUS
  // -----------------------------
  useEffect(() => {
    if (isLoggedIn) {
      wishlistExistsApi(book.id)
        .then(res => setIsFav(res.data === true))
        .catch(err => console.error(err));
    }
  }, [book.id, isLoggedIn]);

  // -----------------------------
  // ADD / REMOVE WISHLIST
  // -----------------------------
  const toggleWishlist = async () => {
    if (!isLoggedIn) {
      alert("Please login to use wishlist");
      return;
    }

    try {
      if (isFav) {
        if (book.wishlistId) await removeWishlistApi(book.wishlistId);
        setIsFav(false);
      } else {
        await addWishlistApi(book.id);
        setIsFav(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------
  // ADD TO CART
  // -----------------------------
  const handleAddToCart = async () => {
    try {
      if (isLoggedIn) {
        await addToCartApi(book.id);
        alert("Added to cart");
      } else {
        // Guest cart: ensure required fields
        addGuestCart({
          book_id: book.id,
          title: book.title,
          coverImage: book.coverImage || "/images/placeholder.png",
          price: book.salePrice ?? book.price,
        });
        alert("Added to cart (Guest)");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="item-card">
      <div className="item-img">
        <Link to={book.slug ? `/books/${book.slug}` : "#"}>
          <img src={book.coverImage || "/images/placeholder.png"} alt={book.title} />
        </Link>

        <Button className="favourite-icon" onClick={toggleWishlist}>
          {isFav ? <HeartFilled /> : <HeartOutlined />}
        </Button>
      </div>

      <div className="item-content">
        <ul className="total-rating">
          {[...Array(5)].map((_, i) => (
            <li key={i}>
              <StarFilled className={i < (book.rating ?? 0) ? "active" : ""} />
            </li>
          ))}
        </ul>

        <Link className="card-title" to={book.slug ? `/books/${book.slug}` : "#"}>
          {book.title || "Untitled Book"}
        </Link>

        {book.author && <h6>Author: {book.author}</h6>}

        <div className="item-price">
          <BiRupee /> {book.salePrice ?? book.price}
          {book.salePrice && book.salePrice !== book.price && (
            <span className="discounted-price">
              <BiRupee /> {book.price}
            </span>
          )}
        </div>

        <Button className="btn btn-primary rounded" onClick={handleAddToCart}>
          Add To Cart
        </Button>
      </div>
    </div>
  );
};

export default Card1;