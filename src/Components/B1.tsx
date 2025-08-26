import React, { useState } from "react";

const B1: React.FC = () => {
  const [name, setName] = useState("Nguyễn Văn A");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Xin chào, {name}</h1>
      <button onClick={() => setName("Shin")}>Đổi tên</button>
    </div>
  );
};

export default B1;
