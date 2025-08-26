import React, { useState } from "react";

const B7: React.FC = () => {
  const [city, setCity] = useState("");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Đà Nẵng">Đà Nẵng</option>
        <option value="Hồ Chí Minh">Hồ Chí Minh</option>
        <option value="Cần Thơ">Cần Thơ</option>
      </select>

      {city && <h2>Thành phố được chọn: {city}</h2>}
    </div>
  );
};

export default B7;
