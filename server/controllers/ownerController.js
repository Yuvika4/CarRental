import imagekit from "../configs/imageKit.js";
import User from "../models/user.js";
import Car from "../models/car.js";
import fs from "fs";
import Booking from "../models/booking.js";

export const changeRoleToOwner = async (req, res) => {
    try {
        const {_id}=req.user;
       await User.findByIdAndUpdate(_id, { role: "owner" });
        res.status(200).json({ success: true, message: "User role changed to owner successfully" });
    }
    catch (e) {
        res.status(500).json({ message: "Server Error" });
    }
}

//API to list car

// export const addCar = async (req, res) => {
//     try {
//         const {_id}=req.user;
//         let car=JSON.parse(req.body.carData);
//         const imageFile=req.file;
//         const fileBuffer=fs.readFileSync(imageFile.path);
//       const response= await imagekit.upload({
//         file: fileBuffer,
//         fileName:imageFile.originalname,
//         folder:"/cars"
//        })

//        var optimizedImageURL=imagekit.url({
//         path:response.filePath,
//         transformation:[{ width:"1280"},{quality:"auto"},{format:"webp"}]
//        })

//        const image=optimizedImageURL;
//        await Car.create({...car, image, owner:_id});
//          res.status(201).json({ success: true, message: "Car added successfully" });

//     } catch (e) {
//         res.status(500).json({ message: "Server Error" });
//     }
// }
export const addCar = async (req, res) => {
  try {
    const { _id } = req.user;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Car image is required",
      });
    }

    const carData = JSON.parse(req.body.carData);

    const {
      brand,
      model,
      year,
      category,
      seating_capacity,
      fuel_type,
      transmission,
      pricePerDay,
      location,
      description,
    } = carData;

    const fileBuffer = fs.readFileSync(req.file.path);

    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: req.file.originalname,
      folder: "/cars",
    });

    fs.unlinkSync(req.file.path); // 🔥 cleanup

    const image = imagekit.url({
      path: response.filePath,
      transformation: [
        { width: "1280" },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    await Car.create({
      brand,
      model,
      year,
      category,
      seating_capacity,
      fuel_type,
      transmission,
      pricePerDay,
      location,
      description,
      image,
      owner: _id,
      isAvailable: true,
      isDeleted: false,
    });

    res.status(201).json({
      success: true,
      message: "Car added successfully",
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Server Error" });
  }
};


//API to list owner cars

export const getOwnerCars = async (req, res) => {
    try {
        const {_id}=req.user;           
        const cars=await Car.find({owner:_id});
        res.status(200).json({ success: true, cars });
    } catch (e) {
        res.status(500).json({ message: "Server Error" });
    }
}

//API to toggle car availability
export const toggleCarAvailability = async (req, res) => {
    try {
        const {carId}=req.body;     
        const car=await Car.findById(carId);
        if(car.owner.toString()!==req.user._id.toString()){
            return res
              .status(403)
              .json({ success: false, message: "Unauthorized" });
        }
        car.isAvailable=!car.isAvailable;
        await car.save();
        res.status(200).json({ success: true, message: "Car availability updated successfully" });
    } catch (e) {
        res.status(500).json({ message: "Server Error" });
    }       
}

//API to delete car
export const deleteCar = async (req, res) => {
    try {
        const {carId}=req.body;                     
        const car=await Car.findById(carId);
        if(car.owner.toString()!==req.user._id.toString()){
            return res
              .status(403)
              .json({ success: false, message: "Unauthorized" });
        }
       car.owner=null;
       car.isAvailable=false;
       await car.save();
        res.status(200).json({ success: true, message: "Car deleted successfully" });
    } catch (e) {
        res.status(500).json({ message: "Server Error" });
    }
}

    //API to get dashboard data

    // export const getDashboardData = async (req, res) => {
    //     try {
    //         const {_id,role}=req.user; 
            
    //         if (role !== "owner") {
    //           return res
    //             .status(403)
    //             .json({ success: false, message: "Unauthorized" });
    //         }
    //         const cars=await Car.find({owner:_id});
    //         const bookings=await Booking.find({owner:_id}).populate('car').sort({createdAt:-1});
    //         const pendingBookings=await Booking.find({owner:_id, status:"pending"});
    //         const completedBookings =await Booking.find({owner:_id, status:"confirmed"});
    //         const monthlyRevenue=bookings.slice().filter(booking=>booking.status==='confirmed').reduce((acc,booking)=>acc+booking.price,0);
    //         const dashboardData={
    //             totalCars:cars.length,
    //             totalBookings:bookings.length,  
    //             pendingBookings:pendingBookings.length,
    //             completedBookings:completedBookings.length,
    //             recentBookings:bookings.slice(0,3),
    //             monthlyRevenue
    //         };
    //         res.status(200).json({ success: true,  dashboardData });
    //     } catch (e) {
    //         res.status(500).json({ message: "Server Error" });
    //     }       
    // }
    export const getDashboardData = async (req, res) => {
      try {
        const { _id, role } = req.user;

        if (role !== "owner") {
          return res
            .status(403)
            .json({ success: false, message: "Unauthorized" });
        }

        // 1️⃣ Owner cars
        const cars = await Car.find({ owner: _id }).select("_id");
        const carIds = cars.map((car) => car._id);

        // 2️⃣ Bookings for those cars
        const bookings = await Booking.find({
          car: { $in: carIds },
        })
          .populate("car")
          .sort({ createdAt: -1 });

        const dashboardData = {
          totalCars: cars.length,
          totalBookings: bookings.length,
          pendingBookings: bookings.filter((b) => b.status === "pending")
            .length,
          completedBookings: bookings.filter((b) => b.status === "confirmed")
            .length,
          recentBookings: bookings.slice(0, 3),
          monthlyRevenue: bookings
            .filter((b) => b.status === "confirmed")
            .reduce((acc, b) => acc + b.price, 0),
        };

        res.status(200).json({ success: true, dashboardData });
      } catch (e) {
        console.error(e);
        res.status(500).json({ message: "Server Error" });
      }
    };


    //API to update user image

   export  const updateUserImage = async (req, res) => {
        try {
            const {_id}=req.user;
            const imageFile=req.file;
            const fileBuffer=fs.readFileSync(imageFile.path);
          const response= await imagekit.upload({
            file: fileBuffer,           
            fileName:imageFile.originalname,
            folder:"/users"
           })
              var optimizedImageURL=imagekit.url({
                path:response.filePath,
                transformation:[{ width:"400"},{quality:"auto"},{format:"webp"}]
                })
              const image=optimizedImageURL;
              const user=await User.findByIdAndUpdate(_id, { image });
                res.status(200).json({ success: true, message: "User image updated successfully" });
        } catch (e) {
            res.status(500).json({ message: "Server Error" });
        }
    }