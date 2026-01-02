import Booking from "../models/booking.js";
import Car from "../models/car.js";

const checkAvailability =async(car,pickupDate,returnDate) => {
    // Implementation for checking availability
    const bookings=await Booking.find({
        car,
        pickupDate:{$lt:returnDate},
        returnDate:{$gt:pickupDate}
    });
    return bookings.length===0;
}

//API to check availability of car for given dates and location
export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const {pickupDate,returnDate,location}=req.body;           
        const cars=await Car.find({location,isAvailable:true});
        if(!cars){
            return res.status(404).json({ success: false, message: "Car not found" });
        }       
        const availableCarsPromise=cars.map(async(car)=>{
            const isAvailable=await checkAvailability(car._id,new Date(pickupDate),new Date(returnDate));
            return {...car._doc,isAvailable};
        });
        const availableCars = (await Promise.all(availableCarsPromise)).filter(
          (c) => c.isAvailable
        );

        res.status(200).json({ success: true, availableCars });
    } catch (e) {
        res.status(500).json({ message: "Server Error" });
    }
}

//API to book a car
export const createBooking = async (req, res) => {
    try {
        const {_id} = req.user;
        const {car,pickupDate,returnDate}=req.body;           
        const isAvailable=await checkAvailability(car,pickupDate,returnDate);
        if(!isAvailable){
            return res.status(400).json({ success: false, message: "Car not available for the selected dates" });
        }
        const carData=await Car.findById(car);
        if(!carData){
            return res.status(404).json({ success: false, message: "Car not found" });
        }
       const picked=new Date(pickupDate);
       const returned=new Date(returnDate);
       const noOfDays=Math.ceil((returned-picked)/(1000*60*60*24));
        const price=carData.pricePerDay*noOfDays;
        await Booking.create({
            car,owner:carData.owner,user:_id, pickupDate,returnDate,price
        });
        res.status(200).json({ success: true, message: "Car booked successfully" });
    } catch (e) {
        res.status(500).json({ message: "Server Error" });
    }
}

//API to list user bookings
export const getUserBookings = async (req, res) => {
    try {
        const {_id} = req.user; 
        const bookings=await Booking.find({user:_id}).populate('car').sort({createdAt:-1});
        res.status(200).json({ success: true, bookings });
    }
    catch (e) {
        res.status(500).json({ message: "Server Error" });
    }   
}

//API to list owner bookings
export const getOwnerBookings = async (req, res) => {
    try {  
        if(req.user.role!=="owner"){
            return res.status(403).json({ success: false, message: "Access denied" });
        }     
        const {_id} = req.user;
        const bookings=await Booking.find({owner:_id}).populate('car user').select("-user.password").sort({createdAt:-1});
        res.status(200).json({ success: true, bookings });
    }   
    catch (e) {
        res.status(500).json({ message: "Server Error" });
    }
}

//API to change booking status

export const changeBookingStatus = async (req, res) => {
  try {
    const { _id } = req.user;
    const { bookingId, status } = req.body;
    const booking = await Booking.findById(bookingId);
    if (booking.owner.toString() !== _id.toString()) {
      return res.status(404).json({ success: false, message: "Unauthorized access" });
    }
    booking.status = status;
    await booking.save();
    res.status(200).json({ success: true, message: "Booking status updated successfully" });
  } catch (e) {
    res.status(500).json({ message: "Server Error" });
  }
};