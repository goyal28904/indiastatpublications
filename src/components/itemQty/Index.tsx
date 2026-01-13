// src/pages/Home/Index.tsx
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { MinusOutlined, PlusOutlined } from "@ant-design/icons";

const QuantityControl = () => {
  const [qty, setQty] = useState(1);

  const increaseQty = () => {
    setQty(prev => prev + 1);
  };

  const decreaseQty = () => {
    setQty(prev => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div className="item-qty">
      <Button className="btn-minus" onClick={decreaseQty}>
        <MinusOutlined />
      </Button>

      <Form.Control className="qty-input" type="number" value={qty} min={1} onChange={(e) => setQty(Number(e.target.value))} />

      <Button className="btn-plus" onClick={increaseQty}>
        <PlusOutlined />
      </Button>
    </div>
  );
};

export default QuantityControl;
