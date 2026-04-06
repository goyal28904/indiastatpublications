import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Card, Table, Button, Spinner } from "react-bootstrap";
import { BiRupee } from "react-icons/bi";
import { getOrderById, type Order } from "../../api/orderService";

const OrderSuccess = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) return;

    getOrderById(Number(orderId))
      .then(res => setOrder(res.data))
      .catch(err => console.error("Failed to fetch order", err))
      .finally(() => setLoading(false));

    // ✅ prevent duplicate checkout on refresh
    sessionStorage.removeItem("last_order_id");
  }, [orderId]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!order) {
    return <p className="text-center mt-5">Order not found</p>;
  }

  return (
    <Container className="my-5">
      <Card className="p-4">
        <h2>🎉 Order Confirmed</h2>
        <p>
          Order ID: <strong>#{order.id}</strong>
        </p>
        <p>Status: <strong>{order.status}</strong></p>

        <Table bordered responsive className="mt-3">
          <thead>
            <tr>
              <th>Book</th>
              <th>Author</th>
              <th>Format</th>
              <th>Qty</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map(item => (
              <tr key={item.id}>
                <td>{item.bookName}</td>
                <td>{item.author}</td>
                <td>{item.format}</td>
                <td>{item.quantity}</td>
                <td>
                  <BiRupee /> {item.price}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <h5 className="text-end">
          Total: <BiRupee /> {order.total_amount}
        </h5>

        <div className="mt-4 d-flex gap-3">
          {/* Invoice */}
          <Button
            onClick={() =>
              window.open(
                `${import.meta.env.VITE_API_URL}/orders/${order.id}/invoice`,
                "_blank"
              )
            }
          >
            Download Invoice PDF
          </Button>

          <Link to="/books">
            <Button variant="outline-primary">Continue Shopping</Button>
          </Link>
        </div>
      </Card>
    </Container>
  );
};

export default OrderSuccess;
