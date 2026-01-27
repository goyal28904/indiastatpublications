import React from "react";
import { Button, Form } from "react-bootstrap";

interface QuantityControlProps {
  value: number;
  onChange: (qty: number) => void | Promise<void>;
  disabled?: boolean;
}

const QuantityControl: React.FC<QuantityControlProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  const handleIncrement = () => onChange(value + 1);
  const handleDecrement = () => {
    if (value > 1) onChange(value - 1);
  };

  return (
    <div className="quantity-control d-flex align-items-center gap-2">
      <Button
        size="sm"
        variant="outline-secondary"
        onClick={handleDecrement}
        disabled={disabled || value <= 1}
      >
        -
      </Button>

      <Form.Control
        type="number"
        value={value}
        readOnly
        style={{ width: "50px", textAlign: "center" }}
      />

      <Button
        size="sm"
        variant="outline-secondary"
        onClick={handleIncrement}
        disabled={disabled}
      >
        +
      </Button>
    </div>
  );
};

export default QuantityControl;