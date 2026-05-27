import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-green-700 text-white p-4 flex gap-4 flex-wrap shadow-md">
      <Link to="/" className="font-bold text-lg">🌍 EcoMind AI</Link>
      <Link to="/scanner" className="hover:underline">📸 Scanner</Link>
      <Link to="/carbon" className="hover:underline">🌿 Carbon</Link>
      <Link to="/map" className="hover:underline">🗺️ Map</Link>
      <Link to="/dashboard" className="hover:underline">📊 Dashboard</Link>
    </nav>
  );
};

export default Navbar;