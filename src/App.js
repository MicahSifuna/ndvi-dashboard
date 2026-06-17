import { useState } from "react";
import MapView from "./components/MapView";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  const [ndviData, setNdviData] = useState(null);

  return (
    <>
      <MapView setNdviData={setNdviData} />
      <Dashboard data={ndviData} />
    </>
  );
}

export default App;
