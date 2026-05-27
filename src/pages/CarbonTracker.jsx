import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components so the line chart works
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

// Emission factors (kg CO₂ per unit)
const emissionFactors = {
  transport: 0.21,      // per km (average car)
  electricity: 0.5,     // per kWh
  water: 0.001,         // per litre
  meat: 4.0,            // per meal
  plastic: 0.1,         // per item
};

// Daily impact levels
const getImpactLevel = (co2) => {
  if (co2 < 10) return { text: '🥇 Low', color: 'text-green-600' };
  if (co2 < 25) return { text: '🥈 Moderate', color: 'text-yellow-600' };
  return { text: '🥉 High', color: 'text-red-600' };
};

const CarbonTracker = () => {
  const [form, setForm] = useState({
    transport: 0,
    electricity: 0,
    water: 0,
    meat: 0,
    plastic: 0,
  });
  const [history, setHistory] = useState([]);

  // Calculate today's total CO₂
  const totalCO2 = Object.keys(form).reduce(
    (sum, key) => sum + form[key] * emissionFactors[key],
    0
  );

  const impact = getImpactLevel(totalCO2);

  // Save today's entry to history (we keep only the latest 7 days for the chart)
  const handleLogDay = () => {
    const today = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
    const newEntry = { date: today, co2: +totalCO2.toFixed(2) };
    const updatedHistory = [...history, newEntry].slice(-7); // keep last 7
    setHistory(updatedHistory);
    // Reset form after logging (optional: you can keep values if you prefer)
    setForm({ transport: 0, electricity: 0, water: 0, meat: 0, plastic: 0 });
  };

  // Chart data
  const chartData = {
    labels: history.map((h) => h.date),
    datasets: [
      {
        label: 'CO₂ (kg)',
        data: history.map((h) => h.co2),
        borderColor: 'rgb(34,197,94)',
        backgroundColor: 'rgba(34,197,94,0.2)',
        tension: 0.3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Your 7-Day Carbon Footprint' },
    },
  };

  // Generate personalized tips
  const getTips = () => {
    const tips = [];
    if (form.transport > 20) tips.push('🚲 Try cycling or carpooling for shorter trips.');
    if (form.electricity > 10) tips.push('💡 Switch off unused appliances and use LED bulbs.');
    if (form.water > 100) tips.push('🚿 Reduce shower time and fix leaks.');
    if (form.meat > 2) tips.push('🥬 Try one meat-free meal today – it saves 4 kg CO₂ per meal.');
    if (form.plastic > 5) tips.push('👜 Carry a reusable bag and water bottle.');
    if (tips.length === 0) tips.push('🌱 You are already eco-friendly today!');
    return tips;
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold text-blue-700 mb-4">🌿 Carbon Footprint Tracker</h2>

      {/* Input Form */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <label className="flex flex-col">
          <span className="text-sm font-medium">🚗 Transport (km)</span>
          <input
            type="number"
            value={form.transport}
            onChange={(e) => setForm({ ...form, transport: +e.target.value })}
            className="border rounded p-2 mt-1"
          />
        </label>
        <label className="flex flex-col">
          <span className="text-sm font-medium">⚡ Electricity (kWh)</span>
          <input
            type="number"
            value={form.electricity}
            onChange={(e) => setForm({ ...form, electricity: +e.target.value })}
            className="border rounded p-2 mt-1"
          />
        </label>
        <label className="flex flex-col">
          <span className="text-sm font-medium">💧 Water (litres)</span>
          <input
            type="number"
            value={form.water}
            onChange={(e) => setForm({ ...form, water: +e.target.value })}
            className="border rounded p-2 mt-1"
          />
        </label>
        <label className="flex flex-col">
          <span className="text-sm font-medium">🥩 Meat meals</span>
          <input
            type="number"
            value={form.meat}
            onChange={(e) => setForm({ ...form, meat: +e.target.value })}
            className="border rounded p-2 mt-1"
          />
        </label>
        <label className="flex flex-col">
          <span className="text-sm font-medium">🛍️ Plastic items</span>
          <input
            type="number"
            value={form.plastic}
            onChange={(e) => setForm({ ...form, plastic: +e.target.value })}
            className="border rounded p-2 mt-1"
          />
        </label>
      </div>

      {/* Live CO₂ display */}
      <div className="bg-white rounded shadow p-4 mb-4 text-center">
        <p className="text-lg">Today's CO₂</p>
        <p className="text-4xl font-bold text-blue-600">{totalCO2.toFixed(2)} <span className="text-lg">kg</span></p>
        <p className={`text-xl font-semibold ${impact.color}`}>{impact.text}</p>
        <p className="text-sm text-gray-500 mt-2">
          🌳 Trees needed per year: {Math.ceil(totalCO2 * 365 / 20).toLocaleString()} (approx)
        </p>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded p-3 mb-4">
        <h3 className="font-semibold mb-1">💬 Tips for you</h3>
        <ul className="list-disc list-inside text-sm space-y-1">
          {getTips().map((tip, i) => <li key={i}>{tip}</li>)}
        </ul>
      </div>

      {/* Log day button */}
      <button
        onClick={handleLogDay}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition mb-6"
      >
        📆 Log Today
      </button>

      {/* History chart */}
      {history.length > 0 && (
        <div className="bg-white p-4 rounded shadow">
          <Line data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
};

export default CarbonTracker;