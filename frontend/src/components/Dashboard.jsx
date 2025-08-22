import AssetCard from "../components/AssetCard";

export default function Dashboard() {
  return (
    <div className="content">
      <h2>Dashboard</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        <AssetCard name="Tank A1" type="Tank" status="Active" />
        <AssetCard name="Rifle M16" type="Weapon" status="In Repair" />
      </div>
    </div>
  );
}
