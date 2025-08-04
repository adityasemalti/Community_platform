import React, { useContext } from 'react';
import random from '../assets/random.png';
import { useNavigate } from 'react-router-dom';
import { Context } from '../context/Context';

const Navbar = () => {
  const navigate = useNavigate();
  const { authUser } = useContext(Context);

  const getInitials = (name) => {
    if (!name) return "?";
    return name.trim()[0].toUpperCase();
  };

  return (
    <div className="w-full h-24 border flex items-center justify-between px-5 shadow-lg m-1 rounded-lg bg-white/50 backdrop-blur-md">
      <div className="h-full flex items-center">
        <img src={random} alt="logo" className="h-full object-contain" />
      </div>

      <div>
        {authUser ? (
          <div
          onClick={()=>navigate('/profile')}
            className="flex items-center justify-center text-lg font-semibold h-10 w-10 rounded-full border bg-blue-600 cursor-pointer text-white"
            title={authUser.fullName}
          >
            {getInitials(authUser.fullName)}
          </div>
        ) : (
          <button
            onClick={() => navigate('/login')}
            className="border px-4 py-2 rounded-full text-lg hover:text-white hover:bg-black hover:scale-110 transition duration-300"
          >
            Login
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
