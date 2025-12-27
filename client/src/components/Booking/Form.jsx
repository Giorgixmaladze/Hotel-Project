import InputType from "../Contact/InputType"
import { useState, useEffect } from "react"
const Form = () => {
    const [bookingData, setBookingData] = useState()
    const handleSubmit = (e) => {
        e.preventDefault()
        const form = e.target
        const bookingData = {
            email: form.email.value,
            roomType: form.roomType.value,
            arrivalDate: form.arrivalDate.value,
            departureDate: form.departureDate.value,
            adults: form.adults.value,
            children: form.children.value,
        }   
        setBookingData(bookingData)
        form.reset()
    }
    useEffect(() => {
        if (!bookingData) return 
        const sendBooking = async () => {
            try {
                const res = await fetch("https://server-ckz4.onrender.com/booking", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(bookingData)
                })
            }catch(err){
                console.error(err)
            }
        }
        sendBooking()
    }, [bookingData])
    return (
        <div className="flex justify-center py-10 bg-gray-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg space-y-6"
          >
            <h2 className="text-2xl font-semibold text-gray-800 text-center uppercase">
              Book a Room
            </h2>
    
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-gray-600 font-medium">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="h-[50px] border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Your Email Address"
              />
            </div>
    
            {/* Arrival & Departure */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="arrivalDate" className="text-gray-600 font-medium">
                  Arrival Date
                </label>
                <input
                  type="date"
                  name="arrivalDate"
                  id="arrivalDate"
                  className="h-[50px] border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="departureDate" className="text-gray-600 font-medium">
                  Departure Date
                </label>
                <input
                  type="date"
                  name="departureDate"
                  id="departureDate"
                  className="h-[50px] border border-gray-300 rounded-lg px-4 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
            </div>
    
            {/* Adults & Children */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="adults" className="text-gray-600 font-medium">
                  Adults
                </label>
                <select
                  name="adults"
                  id="adults"
                  className="h-[50px] border border-gray-300 rounded-lg px-4 text-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="">Select Adults</option>
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
    
              <div className="flex flex-col gap-2">
                <label htmlFor="children" className="text-gray-600 font-medium">
                  Children
                </label>
                <select
                  name="children"
                  id="children"
                  className="h-[50px] border border-gray-300 rounded-lg px-4 text-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option value="">Select Children</option>
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
    
           
            <div className="flex flex-col gap-2">
              <label htmlFor="roomType" className="text-gray-600 font-medium">
                Room Type
              </label>
              <select
                name="roomType"
                id="roomType"
                className="h-[50px] border border-gray-300 rounded-lg px-4 text-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                <option value="">Select Room Type</option>
                <option value="single">Single Room</option>
                <option value="double">Double Room</option>
                <option value="deluxe">Deluxe Room</option>
              </select>
            </div>
    
      
          
           
            <button
              type="submit"
              className="w-full h-[50px] bg-[#deb872]  text-white font-semibold rounded-lg uppercase tracking-wide transition"
            >
              Book a Room Now
            </button>
    
            {status && (
              <p className="text-center text-sm text-gray-600 pt-2">{status}</p>
            )}
          </form>
        </div>
      )
    }
    
    export default Form