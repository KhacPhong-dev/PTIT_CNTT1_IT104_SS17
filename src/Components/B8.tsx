import React, { useState } from "react";

const B8: React.FC = () => {
  const [cities, setCities] = useState<string[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setCities(selected);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <select multiple value={cities} onChange={handleChange}>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Đà Nẵng">Đà Nẵng</option>
        <option value="Hồ Chí Minh">Hồ Chí Minh</option>
        <option value="Cần Thơ">Cần Thơ</option>
      </select>

      <h2>Các thành phố được chọn:</h2>
      <ul>
        {cities.map((city, index) => (
          <li key={index}>{city}</li>
        ))}
      </ul>
    </div>
  );
};

export default B8;
