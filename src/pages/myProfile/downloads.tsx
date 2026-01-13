// src/pages/Home/Index.tsx
import { Button, Col, Row, Table } from "react-bootstrap";
import Product1 from "@images/1.jpg";
import Product2 from "@images/2.jpg";
import Product3 from "@images/3.jpg";
import { BiDownload, BiRupee } from "react-icons/bi";

const Downloads: React.FC = () => {

  return (
    <>
     <div className="my-profile">          
        <Row className="gy-3">
          <Col md={12}>
            <div className="main-title">
              <h2>Downloads</h2>
            </div>
          </Col>
          <Col md={12}>   
            <div className="table-responsive">
             <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Book Image</th>
                    <th>Book Name</th>
                    <th>Author</th>
                    <th>Price</th>
                    <th>Book Format</th>
                    <th>Purchase Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>
                      <div className="product-img">
                        <img src={Product1} alt="" />
                      </div>
                    </td>
                    <td>Andhram Pradesh District Factbook</td>
                    <td>Cosmic Era</td>
                    <td><BiRupee /> 69.9</td>
                    <td>Print Books</td>
                    <td>01 Jan 2026</td>
                    <td>
                      <div className="table-action-btns">
                        <Button className="btn btn-outline-primary"><BiDownload /></Button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td>
                      <div className="product-img">
                        <img src={Product2} alt="" />
                      </div>
                    </td>
                    <td>Election Atals of India</td>
                    <td>Cosmic Era</td>
                    <td><BiRupee /> 69.9</td>
                    <td>Print Books</td>
                    <td>01 Jan 2026</td>
                    <td>
                      <div className="table-action-btns">
                        <Button className="btn btn-outline-primary"><BiDownload /></Button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td>
                      <div className="product-img">
                        <img src={Product3} alt="" />
                      </div>
                    </td>
                    <td>Election Atals of India</td>
                    <td>Cosmic Era</td>
                    <td><BiRupee /> 69.9</td>
                    <td>eFlipbook</td>
                    <td>01 Jan 2026</td>
                    <td>
                      <div className="table-action-btns">
                        <Button className="btn btn-outline-primary"><BiDownload /></Button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </div> 
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Downloads;