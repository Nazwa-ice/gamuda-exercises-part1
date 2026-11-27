import { useState } from "react";

function TemperatureConv() {
  const [celcius, setCelcius] = useState("");
  const [farenheit, setFerenheit] = useState("");

  const handleCelciusChange = (e) => {
    const value = e.target.value;
    setCelcius(value);
    setFerenheit(value === "" ? "" : ((value * 9) / 5 + 32).toFixed(2));
  };

  const handleFarenheitChange = (e) => {
    const value = e.target.value;
    setFerenheit(value);
    setCelcius(value === "" ? "" : (((value - 32) * 5) / 9).toFixed(2));
  };
  return (
    <div>
      <h2> Temperature Converter</h2>
      <label>
        Celcius:
        <input type="number" value={celcius} onChange={handleCelciusChange} />
      </label>
      <br />
      <label>
        Farenheit:
        <input
          type="number"
          value={farenheit}
          onChange={handleFarenheitChange}
        />
      </label>
    </div>
  );
}export default TemperatureConv;
