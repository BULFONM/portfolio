import { NavLink } from 'react-router-dom';
import { Laptop2 } from 'lucide-react';

function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Laptop2 className="h-8 w-8" />
            <span className="ml-2 text-xl font-bold">Portfolio BTS SIO SISR</span>
          </div>
          <div className="flex space-x-4">
            <NavLink 
              to="/" 
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 transition ${
                  isActive ? 'bg-indigo-700' : ''
                }`
              }
            >
              Accueil
            </NavLink>
            <NavLink 
              to="/apropos" 
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 transition ${
                  isActive ? 'bg-indigo-700' : ''
                }`
              }
            >
              À Propos
            </NavLink>
            <NavLink 
              to="/realisations" 
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 transition ${
                  isActive ? 'bg-indigo-700' : ''
                }`
              }
            >
              Réalisations
            </NavLink>
            <NavLink 
              to="/veille" 
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-500 transition ${
                  isActive ? 'bg-indigo-700' : ''
                }`
              }
            >
              Veille Technologique
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;