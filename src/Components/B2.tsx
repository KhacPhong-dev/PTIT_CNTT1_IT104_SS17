import React, { useState } from "react";

const B2: React.FC = () => {
  const [product] = useState({
    id: 1,
    name: "Cocacola",
    price: 20000,
    quantity: 5
  });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Sản phẩm: {product.name}</h2>
    </div>
  );
};

export default B2;
