import Header from "../../components/Header"
import PageBanner from "../../components/PageBanner"
import { useState, useEffect } from "react"
import { fetchData } from "../../utils/fetchData"
import { data } from "react-router-dom"
import RoomCard from "../../components/Rooms/RoomCard"
import Footer from "../../components/Footer/Footer"
const Rooms = () => {
    const [rooms, setRooms] = useState([])
    useEffect(() => {
        fetchData("https://server-2-bey2.onrender.com/rooms").then((data) => {
            setRooms(data)
        })
    }, [])
    return (
        <div>
            <Header />
            <PageBanner title="Rooms List View" background="/home/zante3.jpg" />
            <div className="min-[375px]:flex min-[375px]:flex-col min-[375px]:items-center pt-10">
                {
                    rooms.map((room) => {
                        return (
                            <RoomCard image={room.image} title={room.name} description={room.description} price={room.price} />
                        )
                    })
                }
            </div>
        
            <Footer />
        </div>
    )
    
}

export default Rooms