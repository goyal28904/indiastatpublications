// src/pages/Home/Index.tsx
import Accordion from 'react-bootstrap/Accordion';
import AndhraPradesh from '@images/states-icons/andhra-pradesh.png';
import { Link } from 'react-router-dom';

const StatesFilter: React.FC = () => {
  return (
    <>
    <div className="states-filter">
        <Accordion defaultActiveKey="0">
            <Accordion.Item eventKey="0">
                <Accordion.Header>Electoral Books</Accordion.Header>
                <Accordion.Body>
                    <ul className="states-list">
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="Andhra Pradesh" /></span>Andhra Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Arunachal Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Assam</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Bihar</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Chhattisgarh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Goa</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Gujarat</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Haryana</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Himachal Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Jharkhand</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Karnataka</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Kerala</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Madhya Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Maharashtra</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Manipur</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Meghalaya</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Mizoram</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Nagaland</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Odisha</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Punjab</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Rajasthan</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Sikkim</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Tamil Nadu</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Telangana</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Tripura</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Uttar Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Uttarakhand</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>West Bengal</div> <span className='count'>30</span></Link></li>
                    </ul>
                </Accordion.Body>
            </Accordion.Item>
            {/* <Accordion.Item eventKey="1">
                <Accordion.Header>Assembly Factbook</Accordion.Header>
                <Accordion.Body>
                    <ul className="states-list">
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="Andhra Pradesh" /></span>Andhra Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Arunachal Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Assam</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Bihar</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Chhattisgarh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Goa</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Gujarat</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Haryana</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Himachal Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Jharkhand</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Karnataka</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Kerala</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Madhya Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Maharashtra</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Manipur</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Meghalaya</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Mizoram</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Nagaland</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Odisha</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Punjab</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Rajasthan</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Sikkim</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Tamil Nadu</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Telangana</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Tripura</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Uttar Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Uttarakhand</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>West Bengal</div> <span className='count'>30</span></Link></li>
                    </ul>
                </Accordion.Body>
            </Accordion.Item>
            <Accordion.Item eventKey="2">
                <Accordion.Header>District Factbook</Accordion.Header>
                <Accordion.Body>
                    <ul className="states-list">
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="Andhra Pradesh" /></span>Andhra Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Arunachal Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Assam</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Bihar</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Chhattisgarh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Goa</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Gujarat</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Haryana</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Himachal Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Jharkhand</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Karnataka</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Kerala</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Madhya Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Maharashtra</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Manipur</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Meghalaya</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Mizoram</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Nagaland</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Odisha</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Punjab</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Rajasthan</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Sikkim</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Tamil Nadu</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Telangana</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Tripura</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Uttar Pradesh</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>Uttarakhand</div> <span className='count'>30</span></Link></li>
                        <li><Link to=""><div className="name-with-icon"><span className='icon'><img src={AndhraPradesh} alt="" /></span>West Bengal</div> <span className='count'>30</span></Link></li>
                    </ul>
                </Accordion.Body>
            </Accordion.Item> */}
        </Accordion>
    </div>    
    </>
  );
};

export default StatesFilter;