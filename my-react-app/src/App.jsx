import "./App.css";
import { Card } from "./component/Card";

function App() {
  return (
    <>
      <Card name="Laptop " price="12" description="Potente" />

      <Card name="Smartphone" price="89" description="Teléfono" />

      <Card name="Auriculares" price="149" description="Sonido" />
    </>
  );
}

export default App;
