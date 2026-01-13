// src/pages/Home/Index.tsx
import React, { useState } from 'react';
import { Button } from "react-bootstrap";

import Slide2 from "@images/2.jpg";


import { HeartOutlined, HeartFilled, StarFilled } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { BiRupee } from 'react-icons/bi';

const Card2: React.FC = () => {
    const [isFav, setIsFav] = useState(false);
  return (
    <>
        <div className="item-card">
            <div className="item-img">
                <Link to="/detail-page">
                    <img src={Slide2} alt="" />
                </Link>
                <Button className="favourite-icon" onClick={() => setIsFav(!isFav)}>
                    {isFav ? <HeartFilled /> : <HeartOutlined />}
                </Button>
            </div>
            <div className="item-content">
                <ul className="total-rating d-none">
                    <li><StarFilled className="active" /></li>
                    <li><StarFilled className="active" /></li>
                    <li><StarFilled className="active" /></li>
                    <li><StarFilled className="active" /></li>
                    <li><StarFilled /></li>
                </ul>
                <Link className="card-title" to="/detail-page">Redemption’s Echo</Link>
                <h6>Author: Cosmic Era</h6>
                <div className="item-price">
                    <BiRupee />69.9 <span className="discounted-price"><BiRupee />99.9</span>
                </div>
                <Button className="btn btn-primary rounded">Add To Cart</Button>
            </div>
        </div>    
    </>
  );
};

export default Card2;