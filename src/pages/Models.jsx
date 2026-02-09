import React from "react";
import { useSelector } from "react-redux";
import "./Pages.css";

function Models() {
  const models = useSelector((state) => state.cars.models);

  return (
    <div className="page">
      <h1>Модели Mercedes-Benz</h1>
      <ul>
        {models.map((car) => (
          <li key={car.id}>
            <strong>{car.name}</strong> — {car.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Models;
