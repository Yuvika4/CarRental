import React, { useState } from "react";
import Title from "../../components/owner/Title";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";


const AddCar = () => {
  const {axios,currency}=useAppContext();
  const [image, setImage] = useState(null);
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: 0,
    pricePerDay: 0,
    category: "",
    transmission: "",
    fuelType: "",
    seatingCapacity: 0,
    location: "",
    description: "",
  });
  const [isLoading,setIsLoading]=useState(false);

  const onSubmitHandler =async (e) => {
    e.preventDefault();
   if(isLoading) return null;
   setIsLoading(true);
   try{
  const formData=new FormData();
  formData.append("image",image)
  formData.append("carData", JSON.stringify(car));

  const {data}=await axios.post('/api/owner/add-car',formData)
  if(data.success){
    toast.success(data.message)
    setImage(null)
    setCar({
      brand: "",
      model: "",
      year: 0,
      pricePerDay: 0,
      category: "",
      transmission: "",
      fuelType: "",
      seatingCapacity: 0,
      location: "",
      description: "",
    });
  }else{
    toast.error(data.message)
  }
   }
   catch(e){
   toast.error(e.response?.data?.message || e.message);
   }finally{
    setIsLoading(false);
   }
  };

  return (
    <div className="px-4 py-10 md:px-10 flex-1">
      <Title
        title="Add New Car"
        subTitle="Fill in the details to add a new car."
      />
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl"
      >
        <div className="flex items-center gap-2 w-full">
          <label htmlFor="car-image" className="block mb-2">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_icon}
              alt="Car"
              className="h-14 rounded cursor-pointer"
            />
            <input
              type="file"
              id="car-image"
              accept="image/*"
              hidden
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>
          <p className="text-sm text-gray-500">Upload a picture of your car</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col w-full">
            <label>Brand</label>
            <input
              type="text"
              placeholder="e.g. BMW,Mercedes,etc."
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.brand}
              onChange={(e) => {
                setCar({ ...car, brand: e.target.value });
              }}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Model</label>
            <input
              type="text"
              placeholder="e.g. X5, C-Class, etc."
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.model}
              onChange={(e) => {
                setCar({ ...car, model: e.target.value });
              }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label>Year</label>
            <input
              type="number"
              placeholder="e.g. 2020, 2021, etc."
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.year}
              onChange={(e) => {
                setCar({ ...car, year: e.target.value });
              }}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Daily Price ({currency})</label>
            <input
              type="number"
              placeholder="e.g.100,200  etc."
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.pricePerDay}
              onChange={(e) => {
                setCar({ ...car, pricePerDay: e.target.value });
              }}
            />
          </div>
          <div className="flex flex-col w-full">
            <label>Category</label>
            <select
              value={car.category}
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              onChange={(e) => {
                setCar({ ...car, category: e.target.value });
              }}
            >
              <option value="">Select Category</option>
              <option value="SUV">SUV</option>
              <option value="Sedan">Sedan</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Convertible">Convertible</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="flex flex-col w-full">
            <label>Transmission</label>
            <select
              value={car.transmission}
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              onChange={(e) => {
                setCar({ ...car, transmission: e.target.value });
              }}
            >
              <option value="">Select Transmission</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Semi-Automatic">Semi-Automatic</option>
            </select>
          </div>
          <div className="flex flex-col w-full">
            <label>Fuel Type</label>
            <select
              value={car.fuel_type}
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              onChange={(e) => {
                setCar({ ...car, fuel_type: e.target.value });
              }}
            >
              <option value="">Select Fuel Type</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="Gas">Gas</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div className="flex flex-col w-full">
            <label>Seating Capacity</label>
            <input
              type="number"
              placeholder="e.g.4,5  etc."
              className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
              value={car.seating_capacity}
              onChange={(e) => {
                setCar({ ...car, seating_capacity: e.target.value });
              }}
            />
          </div>
        </div>

        <div className="flex flex-col w-full">
          <label>Location</label>
          <select
            value={car.location}
            className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
            onChange={(e) => {
              setCar({ ...car, location: e.target.value });
            }}
          >
            <option value="">Select Location</option>
            <option value="New York">New York</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="Houston">Houston</option>
            <option value="Chicago">Chicago</option>
          </select>
        </div>

        <div className="flex flex-col w-full">
          <label>Description</label>
          <textarea
            rows={5}
            placeholder="A luxurious SUV with a powerful engine and spacious interior."
            className="px-3 py-2 mt-1 border border-borderColor rounded-md outline-none"
            value={car.description}
            onChange={(e) => {
              setCar({ ...car, description: e.target.value });
            }}
          ></textarea>
        </div>
        <button className="flex items-center justify-center bg-primary text-white px-4 py-2.5 mt-4 font-medium cursor-pointer rounded-md w-max gap-2">
          <img src={assets.tick_icon} />
         { isLoading?"Listing...":"List Your Car"}
        </button>
      </form>
    </div>
  );
};

export default AddCar;
