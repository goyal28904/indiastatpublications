import React, { useEffect, useState } from "react";
import { Button, Col, Container, Row, Table, Spinner, Card } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import QuantityControl from "../../components/QuantityControl";
import { Link } from "react-router-dom";

import { getCartApi, updateCartApi, removeCartApi, mergeGuestCartApi } from "../../api/cartService";
import { getGuestCart, updateGuestQty, removeGuestItem } from "../../api/guestCartService";
import { DeleteOutlined } from "@ant-design/icons";
import { BiRupee } from "react-icons/bi";

export interface CartItem {
  id?: number; // undefined for guest cart
  book_id: number;
  title: string;
  coverImage: string;
  price: number;
  quantity: number;
}

const Cart: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const isLoggedIn = !!localStorage.getItem("token");

  // -----------------------------
  // LOAD CART & MERGE GUEST CART
  // -----------------------------
  const loadCart = async () => {
    try {
      setLoading(true);
      if (isLoggedIn) {
        await mergeGuestCartApi();
        const res = await getCartApi();
        setCartItems(res.data);
      } else {
        setCartItems(getGuestCart());
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  // -----------------------------
  // UPDATE QUANTITY
  // -----------------------------
  const handleQtyChange = async (book_id: number, qty: number) => {
    try {
      if (isLoggedIn) {
        const item = cartItems.find(c => c.book_id === book_id);
        if (item?.id) await updateCartApi(item.id, qty);
      } else {
        updateGuestQty(book_id, qty);
      }

      setCartItems(prev =>
        prev.map(item =>
          item.book_id === book_id ? { ...item, quantity: qty } : item
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------
  // REMOVE ITEM
  // -----------------------------
  const handleRemove = async (book_id: number) => {
    try {
      if (isLoggedIn) {
        const item = cartItems.find(c => c.book_id === book_id);
        if (item?.id) await removeCartApi(item.id);
      } else {
        removeGuestItem(book_id);
      }

      setCartItems(prev => prev.filter(item => item.book_id !== book_id));
    } catch (err) {
      console.error(err);
    }
  };

  // -----------------------------
  // CALCULATE TOTALS
  // -----------------------------
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = 0;
  const estimatedTotal = subtotal - discount;

  const formatPrice = (price: number) => `₹${price.toFixed(2)}`;

  // -----------------------------
  // RENDER
  // -----------------------------
  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <>
        <InnerBanner />
        <section className="common-section cart-items-section text-center py-5">
          <h2>Your Cart is Empty</h2>
          <Link to="/" className="btn btn-primary mt-3">
            Continue Shopping
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <InnerBanner />
      <section className="common-section cart-items-section">
        <Container>
          <div className="main-title flex-wrap gap-3">
            <h2>Your Cart</h2>
          </div>

          <Row>
            <Col md={8}>
              <div className="table-responsive">
                <Table striped bordered hover className="align-top">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product Info</th>
                      <th>Unit Price</th>
                      <th>Quantity</th>
                      <th>Subtotal</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map(item => (
                      <tr key={item.book_id}>
                        <td>
                          <img src={item.coverImage} alt={item.title} width={60} />
                        </td>
                        <td>{item.title}</td>
                        <td>{formatPrice(item.price)}</td>
                        <td>
                          <QuantityControl
                            value={item.quantity}
                            onChange={(qty: number) => handleQtyChange(item.book_id, qty)}
                            disabled={false}
                          />
                        </td>
                        <td>{formatPrice(item.price * item.quantity)}</td>
                        <td>
                          <Button className="btn-delete" variant="outline-danger" onClick={() => handleRemove(item.book_id)}>
                            <DeleteOutlined />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            </Col>

            <Col md={4}>
                <Card className="p-0 cart-total">
                  <Card.Header>Cart Totals</Card.Header>
                  <Card.Body>
                    <div className="subtotal d-flex justify-content-between">
                      <h5>Subtotal</h5>
                      <div className="subtotal-price"><BiRupee />{formatPrice(subtotal)}</div>
                    </div>

                    <div className="discount d-flex justify-content-between">
                      <h5>Discount</h5>
                      <div className="discount-price"><BiRupee />{formatPrice(discount)}</div>
                    </div>

                    <div className="estimated-total d-flex justify-content-between">
                      <h5>Estimated Total</h5>
                      <div className="estimated-price"><BiRupee />{formatPrice(estimatedTotal)}</div>
                    </div>
                    
                    <Link className="btn btn-primary w-100" to="/checkout">Process To Checkout</Link>
                  </Card.Body>
                </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Cart;