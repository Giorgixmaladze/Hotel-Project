import PageBanner from "../../components/PageBanner"
import Header from "../../components/Header"
import Form from "../../components/Booking/Form"
import Footer from "../../components/Footer/Footer"
const Booking = () =>{
    return (
        <div className="min-[375px]:flex min-[375px]:flex-col min-[375px]:items-center">
            <Header/>
            <PageBanner title="Booking" background="/home/zante3.jpg"/>
            <Form/>
            <Footer/>
        </div>
    )
}


export default Booking