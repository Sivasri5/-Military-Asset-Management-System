import React, { useState } from "react";
import "../App.css";

function Assets() {
  const [assets, setAssets] = useState([
    { id: 1, name: "Rifle", quantity: 50 },
    { id: 2, name: "Tank", quantity: 5 },
  ]);

  return (
    <div className="asset-center-container">
      <div className="asset-container">
        <h2 style={{color: "black"}}>Asset Management Module</h2>
        <table style={{ border: "1px solid black", background: "#fff", color: "#000" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Asset Name</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id}>
                <td>{asset.id}</td>
                <td>{asset.name}</td>
                <td>{asset.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Assets;
