import { Search } from "lucide-react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router"; 
import { useAuthStore } from "../store/authStore.js";
import { useState } from "react";
import { HelpCircle, Settings, LogOut } from "lucide-react";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const [showMenu, setShowMenu] = useState(false);
  const [query, setQuery] = useState(""); 
  const navigate = useNavigate();        

  const avatarUrl = user 
    ? `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.username)}` 
    : "";

  const handleLogout = async () => {
    const { message } = await logout();
    toast.success(message);
    setShowMenu(false);
  };

  
  const handleSearch = (e) => {
    if (e.key === "Enter" || e.type === "click") {
      if (query.trim()) {
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
        setQuery("");
      }
    }
  };

  return (    
    <nav className="bg-black text-gray-200 flex justify-between items-center p-4 h-20 text-sm md:text-[15px] font-medium text-nowrap">
      <Link to={"/"}>
        <img src={logo} alt="logo" className="w-26 cursor-pointer brightness-125"/>
      </Link>

     <ul className="hidden xl:flex space-x-8 items-center text-[17px] md:text-[18px] font-semibold text-gray-300">
        <li className="cursor-pointer hover:text-[#e50914]"><Link to="/">Home</Link></li>
        <li className="cursor-pointer hover:text-[#e50914]"><Link to="/category/tvshows">TV Shows</Link></li>
        <li className="cursor-pointer hover:text-[#e50914]"><Link to="/category/movies">Movies</Link></li>
        <li className="cursor-pointer hover:text-[#e50914]"><Link to="/category/anime">Anime</Link></li>
        <li className="cursor-pointer hover:text-[#e50914]"><Link to="/category/popular">New & Popular</Link></li>
        <li className="cursor-pointer hover:text-[#e50914]"><Link to="/category/upcoming">Upcoming</Link></li>
    </ul>

      <div className="flex items-center space-x-4 relative">
        <div className="relative hidden md:inline-flex">
          { }
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-[#333333] px-4 py-2 rounded-full min-w-72 pr-10 outline-none" 
            placeholder="Search..."
          />
          {    }
          <Search 
            onClick={handleSearch}
            className="absolute top-2 right-4 w-5 h-5 cursor-pointer hover:text-[#e50914]"
          />
        </div>

        {!user ? (
          <Link to={"/signin"}>
            <button className="border border-[#333333] py-2 px-4 cursor-pointer">Sign In</button>
          </Link>
        ) : (
          <div className="text-white">
            <img src={avatarUrl} 
              alt="" 
              className="w-10 h-10 rounded-full border-[#e50914] cursor-pointer"
              onClick={() => setShowMenu(!showMenu)}
            />
            {showMenu && (
              <div className="absolute right-0 mt-2 bg-[#232323] bg-opacity-95 rounded-lg z-50 shadow-lg py-4 px-3 flex flex-col gap-2 border border-[#333333]">
                <div className="flex flex-col items-center mb-2">
                  <span className="text-white border border-[#333333] font-semibold text-base">{user.username}</span>
                  <span className="text-xs text-gray-400">{user.email}</span>
                </div>
                <button className="flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer">
                  <HelpCircle className="w-5 h-5" /> Help Center
                </button>
                <button className="flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer">
                  <Settings className="w-5 h-5" /> Settings
                </button>
                <button onClick={handleLogout} className="flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer">
                  <LogOut className="w-5 h-5" /> LogOut
                </button>
              </div>
            )}              
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;