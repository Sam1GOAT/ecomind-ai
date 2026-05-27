import { useState, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

// Badge definitions – each requires a certain number of points
const badgeRules = [
  { name: '🌱 Eco Newbie', minPoints: 10 },
  { name: '🥤 Plastic Warrior', minPoints: 50 },
  { name: '🚲 Carbon Crusher', minPoints: 100 },
  { name: '💧 Water Saver', minPoints: 200 },
  { name: '🌍 Earth Defender', minPoints: 500 },
];

const Dashboard = () => {
  const [points, setPoints] = useState(0);
  const [badges, setBadges] = useState([]);

  // Load saved data from localStorage on first render
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('ecoMindData'));
    if (saved) {
      setPoints(saved.points || 0);
      setBadges(saved.badges || []);
    }
  }, []);

  // Whenever points or badges change, save to localStorage
  useEffect(() => {
    localStorage.setItem('ecoMindData', JSON.stringify({ points, badges }));
  }, [points, badges]);

  // Add points (simulating an eco action)
  const addPoints = (amount, action) => {
    const newPoints = points + amount;
    // Check which new badges should be awarded
    const newBadges = [...badges];
    badgeRules.forEach((rule) => {
      if (newPoints >= rule.minPoints && !newBadges.includes(rule.name)) {
        newBadges.push(rule.name);
      }
    });
    setPoints(newPoints);
    setBadges(newBadges);
  };

  // Calculate progress towards next badge
  const nextBadge = badgeRules.find((rule) => points < rule.minPoints) || badgeRules[badgeRules.length - 1];
  const progressToNext = nextBadge ? Math.min(100, Math.round((points / nextBadge.minPoints) * 100)) : 100;

  // Doughnut chart data for progress ring
  const chartData = {
    labels: ['Earned', 'Remaining'],
    datasets: [
      {
        data: [progressToNext, 100 - progressToNext],
        backgroundColor: ['#22c55e', '#e5e7eb'],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    cutout: '70%',
    responsive: true,
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-3xl font-bold text-purple-700 mb-4">📊 Eco Dashboard</h2>

      {/* Points display */}
      <div className="bg-white rounded shadow p-6 text-center mb-6">
        <p className="text-lg text-gray-600">Your Green Points</p>
        <p className="text-5xl font-bold text-purple-600">{points}</p>
      </div>

      {/* Progress to next badge */}
      <div className="bg-white rounded shadow p-4 mb-6 flex items-center gap-4">
        <div className="w-24 h-24 mx-auto">
          <Doughnut data={chartData} options={chartOptions} />
        </div>
        <div>
          <p className="text-sm text-gray-500">Next badge:</p>
          <p className="text-lg font-semibold">{nextBadge.name}</p>
          <p className="text-xs text-gray-400">{progressToNext}% complete</p>
        </div>
      </div>

      {/* Simulate eco actions */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Simulate an eco action</h3>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => addPoints(10, 'scanned')} className="bg-green-500 text-white p-2 rounded hover:bg-green-600 transition">
            📸 Scanned waste (+10)
          </button>
          <button onClick={() => addPoints(50, 'carfree')} className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition">
            🚲 Car-free day (+50)
          </button>
          <button onClick={() => addPoints(30, 'recycled')} className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 transition">
            ♻️ Recycled properly (+30)
          </button>
          <button onClick={() => addPoints(100, 'treeplanted')} className="bg-green-700 text-white p-2 rounded hover:bg-green-800 transition">
            🌳 Planted a tree (+100)
          </button>
        </div>
      </div>

      {/* Badges */}
      <div>
        <h3 className="font-semibold mb-2">🏅 Your Badges</h3>
        <div className="flex flex-wrap gap-2">
          {badges.length === 0 && <p className="text-gray-400">No badges yet. Start earning!</p>}
          {badges.map((badge, i) => (
            <span key={i} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium shadow">
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* All possible badges */}
      <div className="mt-6">
        <h3 className="font-semibold mb-2">🔒 All Badges</h3>
        <div className="grid grid-cols-1 gap-1">
          {badgeRules.map((rule) => (
            <div key={rule.name} className={`p-2 rounded text-sm flex justify-between ${points >= rule.minPoints ? 'bg-green-50 text-green-800' : 'bg-gray-100 text-gray-400'}`}>
              <span>{rule.name}</span>
              <span>{points >= rule.minPoints ? '✅' : `${rule.minPoints} pts`}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;