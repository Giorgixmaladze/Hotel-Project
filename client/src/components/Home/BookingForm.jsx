import { useState, useEffect } from "react"
const BookingForm = () => {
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
        const sendBooking = async () => {
            try {
                const res = await fetch("https://server-ckz4.onrender.com/booking", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(bookingData)
                })
                console.log(await res.json())
            }catch(err){
                console.error(err)
            }
        }
        sendBooking()
    }, [bookingData])
    return (
        <div className="bg-gray-100 w-11/12 min-[375px]:flex min-[375px]:justify-center min-[375px]:h-[70vh] min-[375px]:items-center min-md:h-[50vh] min-xl:h-[150px] min-xl:relative min-xl:top-[-250px] min-2xl:w-8/12 min-2xl:h-[100px]">
            <form onSubmit={handleSubmit} action="" className="min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-[15px] min-[375px]:w-11/12 min-xl:flex-row min-2xl:gap-2">
                <input type="email" name="email" placeholder="Your Email Address" className="min-[375px]:h-[45px] bg-[#e4e5e7] pl-4 pr-4 text-gray-500 min-xl:w-40" />
                <select name="roomType" placeholder="Select Room Type" className="w-full h-[45px] bg-[#e4e5e7] pl-4 pr-10 text-gray-500 appearance-none outline-none min-xl:w-40 ">
                    <option value="" disabled>Select Room Type</option>
                    <option value="single" className="w-4">Single Room</option>
                    <option value="double">Double Room</option>
                    <option value="deluxe">Deluxe Room</option>
                </select>
                <div className="min-[375px]:w-full min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-5 min-md:flex-row min-md:justify-center min-2xl:gap-2">
                    <div className=" min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-5 min-md:w-6/12 min-xl:flex-row min-2xl:gap-0">
                        <input
                            type="text"
                            name="arrivalDate"
                            placeholder="Arrival Date"
                            className="min-[375px]:h-[45px] bg-[#e4e5e7] pl-4 pr-4 text-gray-500 min-xl:w-40"
                            onFocus={(e) => { e.target.type = 'date' }}
                            onBlur={(e) => { if (!e.target.value) { e.target.type = 'text' } }}
                        />

                        <input
                            type="text"
                            name="departureDate"
                            placeholder="Departure Date"
                            className="min-[375px]:h-[45px] bg-[#e4e5e7] pl-4 pr-4 text-gray-500 min-xl:w-40"
                            onFocus={(e) => { e.target.type = 'date' }}
                            onBlur={(e) => { if (!e.target.value) { e.target.type = 'text' } }}
                        />
                    </div>

                    <div className=" min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-5 min-md:w-6/12 min-xl:flex-row min-2xl:gap-0">
                        <select name="adults" placeholder="Adults" className="w-full min-[375px]:h-[45px] bg-[#e4e5e7] pl-4 pr-10 text-gray-500 appearance-none outline-none min-xl:w-40">
                            <option value="" disabled>Adults</option>
                            <option value="0">0</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>
                        </select>


                        <select name="children" placeholder="Children" className="w-full min-[375px]:h-[45px] bg-[#e4e5e7] pl-4 pr-10 text-gray-500 appearance-none outline-none min-xl:w-40">
                            <option value="" disabled>Children</option>
                            <option value="0">0</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                            <option value="4">4</option>


                        </select>
                    </div>
                </div>



                <button className="min-[375px]:h-[45px] min-[375px]:w-full bg-[#deb86d] text-white font-semibold min-xl:w-500">BOOK A ROOM</button>
            </form>
        </div>
    )
}

export default BookingForm