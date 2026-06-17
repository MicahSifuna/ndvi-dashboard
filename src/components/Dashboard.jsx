export default function Dashboard({ data }) {
  return (
    <div className="dashboard">
      <h3>NDVI Dashboard</h3>

      {!data ? (
        <p>Click map to analyze NDVI</p>
      ) : (
        <>
          <p>Lat: {data.lat}</p>
          <p>Lng: {data.lng}</p>

          <p>NDVI 2025: {data.ndvi2025}</p>
        </>
      )}
    </div>
  );
}
