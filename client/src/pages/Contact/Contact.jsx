import ContactForm from "../../components/Contact/ContactForm"
import Location from "../../components/Contact/Location"
import Footer from "../../components/Footer/Footer"
import Header from "../../components/Header"

import LocationMain from "../../components/Home/Location/LocationMain"

const Contact = () => {
    return (
        <div>
                <Header/>
                <div className="h-[70px] bg-[url('/home/zante.jpg')] bg-cover bg-center bg-no-repeat transition-all">
                <div className="w-full h-full bg-[rgba(245,40,145,0.35)] min-[375px]:flex min-[375px]: flex-col min-[375px]:items-center min-[375px]:justify-center"> </div>
                </div>
                <Location/>
                <ContactForm/>
                <Footer />
        </div> 
    )
}

export default Contact