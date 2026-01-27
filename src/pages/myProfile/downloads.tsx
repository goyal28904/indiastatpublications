// src/pages/Home/Downloads.tsx
import { useEffect, useState } from "react";
import {
  Button,
  Col,
  Row,
  Table,
  Spinner,
  Badge,
  Card,
  Collapse,
  Image,
} from "react-bootstrap";
import { BiDownload, BiRupee } from "react-icons/bi";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import type { Order, OrderItem } from "../../api/orderService";
import { getOrdersByUser } from "../../api/orderService";
import React from "react";

const Downloads: React.FC = () => {
  const [expandedOrders, setExpandedOrders] = useState<number[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = 1; // Number(localStorage.getItem("userId"));

  const toggleOrder = (orderId: number) => {
    setExpandedOrders(prev =>
      prev.includes(orderId)
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  useEffect(() => {
    setLoading(true);
    getOrdersByUser(userId)
      .then(res => setOrders(res.data))
      .catch(err => console.error("Failed to load orders", err))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!orders.length) {
    return (
      <Card className="text-center p-5 shadow-sm">
        <h5>No orders yet</h5>
        <p className="text-muted mb-0">Your purchased books will appear here.</p>
      </Card>
    );
  }

  return (
    <div className="my-profile">
      <Row className="gy-3">
        <Col md={12}>
          <div className="main-title d-flex justify-content-between align-items-center">
            <h2 className="mb-0">My Orders</h2>
            <Badge bg="secondary">Total Orders: {orders.length}</Badge>
          </div>
        </Col>

        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Body className="p-0">
              <div className="table-responsive">
                <Table hover className="mb-0 align-middle">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Order</th>
                      <th>Total</th>
                      <th>Items</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order: Order, index: number) => {
                      const isOpen = expandedOrders.includes(order.id);
                      return (
                        <React.Fragment key={order.id}>
                          {/* Order Summary */}
                          <tr>
                            <td>{index + 1}</td>
                            <td>
                              <strong>#{order.id}</strong>                              
                            </td>
                            <td>
                              <BiRupee /> {order.total_amount}
                            </td>
                            <td>{order.items.length}</td>
                            <td>
                              <Badge bg={order.status === "Completed" ? "success" : "warning"}>
                                {order.status}
                              </Badge>
                            </td>
                            <td className="text-end">
                              <Button
                                size="sm"
                                variant="outline-primary"
                                onClick={() => toggleOrder(order.id)}
                              >
                                {isOpen ? (
                                  <>
                                    Hide <FiChevronUp />
                                  </>
                                ) : (
                                  <>
                                    View <FiChevronDown />
                                  </>
                                )}
                              </Button>
                            </td>
                          </tr>

                          {/* Order Items */}
                          <tr className="p-0">
                            <td colSpan={6} className="border-0 p-0">
                              <Collapse in={isOpen}>
                                <div className="p-3 bg-light">
                                  <Table size="sm" className="mb-0">
                                    <thead>
                                      <tr>
                                        <th></th>
                                        <th>Book</th>
                                        <th>Author</th>
                                        <th>Format</th>
                                        <th>Price</th>
                                        <th className="text-end">Download</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {order.items.map((item: OrderItem) => (
                                        <tr key={item.id}>
                                          <td width={60}>
                                            <Image
                                              src={item.imageUrl}
                                              alt={item.bookName}
                                              thumbnail
                                              width={50}
                                            />
                                          </td>
                                          <td>{item.bookName}</td>
                                          <td>{item.author}</td>
                                          <td>
                                            <Badge bg="info">{item.format}</Badge>
                                          </td>
                                          <td>
                                            <BiRupee /> {item.price}
                                          </td>
                                          <td className="text-end">
                                            {item.format !== "Print Books" ? (
                                              <Button size="sm" variant="outline-success">
                                                <BiDownload /> Download
                                              </Button>
                                            ) : (
                                              <span className="text-muted small">N/A</span>
                                            )}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </Table>
                                </div>
                              </Collapse>
                            </td>
                          </tr>
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </Table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Downloads;
