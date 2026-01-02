import { useContext, createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";


axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

export const AppContext = createContext();

export const AppProvider = ({ children }) => { 
    const navigate=useNavigate();     
    const currency = import.meta.env.VITE_CURRENCY || "$";
    const baseURL = import.meta.env.VITE_BASE_URL;
    const [token,setToken]=useState(null);
    const [user,setUser]=useState(null);
    const [isOwner,setIsOwner]=useState(false);
    const [showLogin,setShowLogin]=useState(false);
    const [pickupDate,setPickupDate]=useState('');
    const [returnDate,setReturnDate]=useState('');
    const [cars,setCars]=useState([]);

   const fetchUser = async () => {
     try {
       const { data } = await axios.get("/api/users/data"); 
       if (data.success) {
         setUser(data.user);
         setIsOwner(data.user.role === "owner");
       } else {
         navigate("/");
       }
     } catch (e) {
       toast.error("Failed to fetch user data");
     }
   };


    const fetchCars=async()=>{
        try{
            const {data}=await axios.get('/api/users/cars');  
            if(data.success){
                setCars(data.cars);
            }else{
                toast.error(data.message);
            }
        }
        catch(e){
            toast.error("Failed to fetch cars");
        }
    }

    const logout=()=>{
        localStorage.removeItem('token');
        setToken(null); 
        setUser(null);
        setIsOwner(false);
        axios.defaults.headers.common["Authorization"] = ``;
        toast.success("Logged out successfully");
    }

    useEffect(()=>{
        const token=localStorage.getItem('token');
       setToken(token); 
       fetchCars();     
    },[]);

    useEffect(()=>{
        if(token){
           axios.defaults.headers.common['Authorization']=`${token}`;
           fetchUser();
        }   
    },[token]);

    const value = {currency,navigate,axios,user,setUser,token,setToken,isOwner,setIsOwner,fetchUser,showLogin,setShowLogin,logout,fetchCars,cars,setCars,pickupDate,setPickupDate,returnDate,setReturnDate};
    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
}

export const useAppContext = () => {
    const context = useContext(AppContext);   
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
}