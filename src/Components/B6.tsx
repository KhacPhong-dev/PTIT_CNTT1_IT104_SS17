import React, { useState } from "react";

const B6: React.FC = () => {
  const [text, setText] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <input
        type="text"
        placeholder="Nhập văn bản..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <h2>Độ dài chuỗi: {text.length}</h2>
    </div>
  );
};

export default B6;
