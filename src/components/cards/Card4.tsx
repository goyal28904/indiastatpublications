// src/pages/Home/Index.tsx

import FreeBook1 from "@images/10.jpg";
import { Link } from "react-router-dom";

const Card4: React.FC = () => {
  return (
    <>
        <div className="item-card-four">
            <Link className="item-img" to="">
                <img src={FreeBook1} alt="" />
                {/* <Button className="favourite-icon">
                    <HeartOutlined />
                </Button> */}
            </Link>
        </div>    
    </>
  );
};

export default Card4;