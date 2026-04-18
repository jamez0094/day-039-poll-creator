import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-indigo-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold hover:text-indigo-200 transition-colors duration-200">
          Poll Creator
        </NavLink>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <NavLink 
                to="/"
                className={({ isActive }) => 
                  `px-3 py-2 rounded-md transition-colors duration-200 ${isActive ? 'bg-indigo-700' : 'hover:bg-indigo-500'}`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/create"
                className={({ isActive }) => 
                  `px-3 py-2 rounded-md transition-colors duration-200 ${isActive ? 'bg-indigo-700' : 'hover:bg-indigo-500'}`
                }
              >
                Create Poll
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
