import React, { useState } from "react";

const B4: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {isVisible && <h2>Đây là tiêu đề</h2>}
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Ẩn tiêu đề" : "Hiện tiêu đề"}
      </button>
    </div>
  );
};

export default B4;
