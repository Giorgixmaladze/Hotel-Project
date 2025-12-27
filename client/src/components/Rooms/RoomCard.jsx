import { Link } from "react-router-dom"
import { FaCoffee } from "react-icons/fa"
import { MdRestaurant } from "react-icons/md"


const RoomCard = ({ image, title, description, price }) => {
    return (
      <div className="w-full flex flex-col min-md:flex-row bg-[#f8f8f8] shadow-sm mb-6 min-[375px]:w-11/12">
    
        <div className="min-md:w-1/3 w-full">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
  
  
        <div className="min-md:w-2/3 flex flex-col justify-between p-6 bg-white">
          <div>
            <h2 className="text-2xl font-light text-gray-800 mb-3">{title}</h2>
            <p className="text-gray-500 leading-relaxed mb-5">
              {description ||
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam."}
            </p>
          </div>
  
      
          <div className="flex gap-3">
            <div className="bg-[#deb86d] text-white p-2 rounded-sm">
              <FaCoffee />
            </div>
            <div className="bg-[#deb86d] text-white p-2 rounded-sm">
              <MdRestaurant />
            </div>
          </div>
        </div>
  

        <div className="min-md:w-1/4 w-full bg-[#f1f1f1] flex flex-col items-center justify-center p-6 gap-4">
          <p className="text-3xl font-light text-gray-800">€{price}</p>
          <p className="uppercase text-gray-500 text-sm">
            Per Night
          </p>
          <Link to="/booking">
            <button className="bg-[#deb86d] text-white font-bold uppercase text-sm px-6 py-2 hover:bg-[#caa75e] transition">
              Book Now
            </button>
          </Link>
        </div>
      </div>
    )
  }
  
  export default RoomCard