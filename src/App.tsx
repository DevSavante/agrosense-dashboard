import "./App.css";

type SensorCardProps = {
  name: string;
  value: string;
  unit: string;
};

function SensorCard({ name, value, unit }: SensorCardProps) {
  return (
    <div className="sensor-card">
      <h2>{name}</h2>

      <p className="sensor-value">
        {value}
        <span className="unit"> {unit}</span>
      </p>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <SensorCard
        name="Soil Moisture"
        value="68"
        unit="%"
      />

      <SensorCard
        name="Temperature"
        value="27"
        unit="°C"
      />

      <SensorCard
        name="Humidity"
        value="74"
        unit="%"
      />
    </div>
  );
}