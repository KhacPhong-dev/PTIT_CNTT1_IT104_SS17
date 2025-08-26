import React, { useState } from "react";

const B3: React.FC = () => {
  const [color, setColor] = useState("black");

  const toggleColor = () => {
    setColor(color === "black" ? "red" : "black");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2 style={{ color: color }}>Đây là một đoạn văn bản</h2>
      <button onClick={toggleColor}>Đổi màu</button>
    </div>
  );
};

export default B3;
