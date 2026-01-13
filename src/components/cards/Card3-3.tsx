// src/pages/Home/Index.tsx
import { Button } from "react-bootstrap";

import Slide3 from "@images/9.jpg";


import { StarFilled } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { BiRupee } from "react-icons/bi";

const Card3: React.FC = () => {
  return (
    <>
        <div className="item-card-three">
            <Link className="item-img" to="/detail-page">
                <img src={Slide3} alt="" />
                {/* <Button className="favourite-icon">
                    <HeartOutlined />
                </Button> */}
                <div className="rating-with-numbers d-inline-flex align-items-center gap-2 d-none">
                    <ul className="total-rating">
                        <li><StarFilled className="active" /></li>
                    </ul>
                    <span>4.0</span>
                </div>
            </Link>
            <div className="item-content">
                {/* <div className="rating-with-numbers d-flex gap-2">
                    <ul className="total-rating">
                        <li><StarFilled className="active" /></li>
                        <li><StarFilled className="active" /></li>
                        <li><StarFilled className="active" /></li>
                        <li><StarFilled className="active" /></li>
                        <li><StarFilled /></li>
                    </ul>
                    <span>4.0</span>
                </div> */}
                <Link className="card-title" to="/detail-page">Redemption’s Echo</Link>
                <h6>Author: Cosmic Era</h6>
                <p>We denounce with righteous indignation and dislike men who are so beguiled and demoralized.We denounce with righteous indignation and dislike men who are so beguiled and demoralized.</p>
                <div className="item-price">
                    <BiRupee />69.9 
                    {/* <span className="discounted-price">$99.9</span> */}
                </div>
                <Button className="btn btn-primary rounded">Add To Cart</Button>
            </div>
        </div>    
    </>
  );
};

export default Card3;