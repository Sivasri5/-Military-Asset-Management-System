export default function AssetCard({ name, type, status }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Type: {type}</p>
      <p>Status: {status}</p>
      <button>View Details</button>
    </div>
  );
}
