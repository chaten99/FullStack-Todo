import { useState, useRef, useEffect } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { User, CheckSquare, LogOut, Settings, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-indigo-600 p-1.5 rounded-xl shadow-lg shadow-indigo-500/20 transition-transform group-hover:rotate-12">
            <CheckSquare className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tight text-gray-900">
            Todo<span className="text-indigo-600">App</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          <NavLink to="/" className={({isActive}) => `px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`}>
            Home
          </NavLink>
          <NavLink to="/todos" className={({isActive}) => `px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive ? "bg-indigo-50 text-indigo-700" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}`}>
            Todos
          </NavLink>
        </div>

        <div className="flex items-center gap-4">
          {!user ? (
            <div className="flex items-center gap-3">
              <button onClick={() => navigate('/login')} className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors">Login</button>
              <button onClick={() => navigate('/signup')} className="px-5 py-2 text-sm font-bold text-white bg-gray-900 rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-xl active:scale-95">Sign Up</button>
            </div>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-3 p-1.5 pr-4 rounded-full transition-all duration-300 ring-2 ring-transparent ${isOpen ? "bg-indigo-50 ring-indigo-100" : "hover:bg-gray-100/70"}`}
              >
                <div className="h-10 w-10 rounded-full border-2 border-indigo-200 overflow-hidden shadow-inner flex items-center justify-center bg-gray-50">
                  {user.avatar ? (
                    <img src={user.avatar} className="h-full w-full object-cover" />
                  ) : (
                    <User size={20} className="text-indigo-300" />
                  )}
                </div>
                <div className="flex flex-col items-start leading-tight">
                  <span className="text-sm font-bold text-gray-900">{user.name}</span>
                  <span className="text-xs text-indigo-600 font-medium">{user.nickname || "@guest"}</span>
                </div>
                <ChevronDown size={14} className={`ml-2 text-gray-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-indigo-500" : ""}`} />
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-white rounded-3xl shadow-2xl border border-gray-100 p-2 animate-in fade-in zoom-in-95 duration-200 ring-1 ring-black/5">
                  <div className="p-4 bg-gray-50/70 rounded-2xl mb-2 flex items-center gap-3">
                    <div className="h-12 w-12 rounded-2xl border-2 border-white shadow-md overflow-hidden flex-shrink-0 bg-gray-100">
                      {user.avatar ? <img src={user.avatar} className="h-full w-full object-cover" /> : <User size={24} className="text-gray-300 p-2" />}
                    </div>
                    <div className="flex flex-col truncate">
                      <p className="text-base font-extrabold text-gray-950 truncate leading-snug">{user.name}</p>
                      <p className="text-[11px] text-gray-500 font-medium truncate mb-0.5">{user.email}</p>
                      <span className="inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-green-50 text-green-700 ring-1 ring-green-100/80">
                         Verified User
                      </span>
                    </div>
                  </div>
                  
                  <Link to="/update-profile" onClick={() => setIsOpen(false)} className="group flex items-center gap-3.5 px-4 py-3 text-sm font-semibold text-gray-700 rounded-xl hover:bg-indigo-50 hover:text-indigo-700 transition-colors">
                    <Settings size={18} className="text-gray-400 group-hover:text-indigo-500" /> Account Settings
                  </Link>
                  <button onClick={handleLogout} className="flex w-full items-center gap-3.5 px-4 py-3 text-sm font-semibold text-red-600 rounded-xl hover:bg-red-50 transition-colors">
                    <LogOut size={18} className="text-red-400 group-hover:text-red-600" /> Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;