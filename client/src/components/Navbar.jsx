import { useEffect, useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const {setShowLogin,user,logout,isOwner,axios,setIsOwner}=useAppContext();
const location=useLocation();
const [open,setOpen]=useState(false);
const navigate=useNavigate();


const changeRole=async()=>{
  try{
    const {data}=await axios.post('/api/owner/change-role');  
    if(data.success){
      setIsOwner(true);
      toast.success("You are now an owner");
      navigate("/owner");
    }else{
      toast.error(data.message);
    }
  }
  catch(e){
    toast.error("Not Authorized");
  }
}

useEffect(() => {
  if (open) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [open]);


  return (
    <div
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-600 border-b border-borderColor relative transition-all  ${
        location.pathname === "/" && "bg-light"
      } `}
    >
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="h-12" />
      </Link>
    
      <div
  className={`max-sm:fixed max-sm:z-50 max-sm:h-screen max-sm:w-full 
  max-sm:top-16 max-sm:right-0 max-sm:border-t 
  max-sm:border-borderColor max-sm:bg-white max-sm:p-4 
  max-sm:overflow-y-auto max-sm:transition-transform 
  max-sm:duration-300 sm:flex sm:flex-row sm:items-center 
  sm:gap-8 flex flex-col items-start gap-4 ${
    open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"
  }`}
>

        {menuLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="max-sm:block sm:inline-block"
             onClick={() => setOpen(false)}
          >
            {link.name}
          </Link>
        ))}
        <div className="hidden lg:flex items-center text-sm gap-2 border border-borderColor px-3 rounded-full max-w-56">
          <input
            type="text"
            placeholder="Search"
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
          />
          <img src={assets.search_icon} alt="search" />
        </div>

        <div className="flex gap-6 max-sm:flex-col items-start sm:items-center">
          <button className="cursor-pointer" onClick={() =>{ setOpen(false);isOwner? navigate("/owner"):changeRole()}}>
           {isOwner ? "Dashboard" : "List Cars"}
          </button>
          <button
            onClick={() =>{ setOpen(false);user?logout(): setShowLogin(true)}}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition-all text-white rounded-lg"
          >
            {user ? "Logout" : "Login"}
          </button>
        </div>
      </div>

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="sm:hidden cursor-pointer"
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
      </button>
    </div>
  );
};

export default Navbar;
