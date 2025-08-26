import React, { useState } from "react";

const B5: React.FC = () => {
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <input
        type="text"
        placeholder="Nhập gì đó..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <h2>Giá trị nhập vào: {text}</h2>
    </div>
  );
};

export default B5;
