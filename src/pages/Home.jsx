import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold text-green-600 bg-white p-6 rounded shadow-lg">
        🌍 EcoMind AI
      </h1>
      <p className="text-lg text-gray-700">Your intelligent environmental assistant</p>
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <Link to="/scanner" className="bg-green-500 text-white p-4 rounded text-center hover:bg-green-600 transition">
          📸 Scan Waste
        </Link>
        <Link to="/carbon" className="bg-blue-500 text-white p-4 rounded text-center hover:bg-blue-600 transition">
          🌿 Carbon Tracker
        </Link>
        <Link to="/map" className="bg-yellow-500 text-white p-4 rounded text-center hover:bg-yellow-600 transition">
          🗺️ Recycling Map
        </Link>
        <Link to="/dashboard" className="bg-purple-500 text-white p-4 rounded text-center hover:bg-purple-600 transition">
          📊 Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Home;