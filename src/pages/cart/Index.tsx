// src/pages/Home/Index.tsx
import { Button, Card, Col, Container, Row, Table } from "react-bootstrap";
import InnerBanner from "../../components/innerBanner/Index";
import Form from 'react-bootstrap/Form';

import Item1 from "@images/1.jpg";
import Item2 from "@images/2.jpg";
import Item3 from "@images/3.jpg";
import { DeleteOutlined } from "@ant-design/icons";
import QuantityControl from '../../components/itemQty/Index'
import { Link } from "react-router-dom";
import { BiRupee } from "react-icons/bi";
const Cart: React.FC = () => {
  return (
    <>
     <InnerBanner />

     <section className="common-section cart-items-section">
        <Container>
          <div className="main-title flex-wrap gap-3">
            <h2>Your Cart</h2>
            {/* <Button>refresh</Button> */}
          </div>
          <Row>
            <Col md={8}>
              <div className="table-responsive">
                <Table striped bordered hover className="align-top">
                  <thead>
                    <tr>
                      <th><Form.Check aria-label="option 1" /></th>
                      <th>Image</th>
                      <th>Product Info</th>
                      <th>Unit Price</th>
                      <th>Quantity</th>
                      <th>Subtotal</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><Form.Check aria-label="option 2" /></td>
                      <td>
                        <div className="item-img">
                          <img src={Item1} alt="Poetry" />
                        </div>
                      </td>
                      <td>
                        <h4 className="item-name">Redemption’s Echo</h4>
                        <p className="author-name"><strong>Author:</strong> Cosmic Era</p>
                      </td>
                      <td><BiRupee /> 98</td>
                      <td>
                        {/* <div className="item-qty">
                          <Button className="btn-minus"><MinusOutlined /> </Button>
                          <Form.Control className="qty-input" type="number" id="numbers" />
                          <Button className="btn-plus"><PlusOutlined /></Button>
                        </div> */}
                        <QuantityControl />

                      </td>
                      <td><BiRupee /> 98</td>
                      <td>
                        <Button className="btn-delete" variant="outline-danger"><DeleteOutlined /></Button>
                      </td>
                    </tr>
                    <tr>
                      <td><Form.Check aria-label="option 2" /></td>
                      <td>
                        <div className="item-img">
                          <img src={Item2} alt="Poetry" />
                        </div>
                      </td>
                      <td>
                        <h4 className="item-name">Redemption’s Echo</h4>
                        <p className="author-name"><strong>Author:</strong> Cosmic Era</p>
                      </td>
                      <td><BiRupee /> 98</td>
                      <td>
                        {/* <div className="item-qty">
                          <Button className="btn-minus"><MinusOutlined /> </Button>
                          <Form.Control className="qty-input" type="number" id="numbers" />
                          <Button className="btn-plus"><PlusOutlined /></Button>
                        </div> */}
                        <QuantityControl />
                      </td>
                      <td>$98</td>
                      <td>
                        <Button className="btn-delete" variant="outline-danger"><DeleteOutlined /></Button>
                      </td>
                    </tr>
                    <tr>
                      <td><Form.Check aria-label="option 2" /></td>
                      <td>
                        <div className="item-img">
                          <img src={Item3} alt="Poetry" />
                        </div>
                      </td>
                      <td>
                        <h4 className="item-name">Redemption’s Echo</h4>
                        <p className="author-name"><strong>Author:</strong> Cosmic Era</p>
                      </td>
                      <td><BiRupee /> 98</td>
                      <td>
                        {/* <div className="item-qty">
                          <Button className="btn-minus"><MinusOutlined /> </Button>
                          <Form.Control className="qty-input" type="number" id="numbers" />
                          <Button className="btn-plus"><PlusOutlined /></Button>
                        </div> */}
                        <QuantityControl />
                      </td>
                      <td><BiRupee /> 98</td>
                      <td>
                        <Button className="btn-delete" variant="outline-danger"><DeleteOutlined /></Button>
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </Col>
            <Col md={4}>
              <Card className="p-0 cart-total">
                <Card.Header>Cart Totals</Card.Header>
                <Card.Body>                  
                  {/* <div className="discount-code">
                      <Form.Control type="text" placeholder="Add voucher discount" />
                      <Button>Apply Code</Button>
                  </div> */}

                  <div className="subtotal d-flex justify-content-between">
                    <h5>Subtotal</h5>
                    <div className="subtotal-price"><BiRupee />158.00</div>
                  </div>

                  <div className="discount d-flex justify-content-between">
                    <h5>Discount</h5>
                    <div className="discount-price"><BiRupee />18.00</div>
                  </div>

                  <div className="estimated-total d-flex justify-content-between">
                    <h5>Estimated Total</h5>
                    <div className="estimated-price"><BiRupee />140.00</div>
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
