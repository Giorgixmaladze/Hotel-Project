import InputType from "./InputType"

const ContactForm = () => {
    return (
        <div className="min-[375px]:pt-10 min-[375px]:flex min-[375px]:flex-col min-[375px]:w-full pb-10 min-[375px]:items-center">

            <div className="min-[375px]:flex min-[375px]:flex-col min-[375px]:items-center min-[375px]:w-11/12 min-lg:w-9/12 min-xl:w-6/12">
                <div className="min-[375px]:w-full">
                    <h3 className="min-[375px]:text-[25px] text-gray-600 ">Contact Us</h3>
                </div>
                <form action="" className="min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-5 min-[375px]:pt-5 min-[375px]:w-full min-md:items-center">
                    <span className="min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-5 min-md:flex-row min-md:justify-evenly min-md:w-full">
                        <InputType type="text" placeholder="Your Name" id="name" label="Name" />
                        <InputType type="number" placeholder="Phone" id="phone" label="Phone" />
                        <InputType type="email" placeholder="Email" id="email" label="Email" />
                    </span>

                    <span className="min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-2 min-md:w-full">
                        <label htmlFor="message" className="text-gray-600">Message</label>
                        <textarea className="pl-5 w-full h-[100px] border border-gray-300 pt-2" id="message" placeholder="Your Message..."></textarea>
                    </span>
                    <button className="bg-[#deb872] min-[375px]:h-[45px]  min-[375px]:flex min-[375px]:items-center justify-center min-[375px]:gap-5 text-white uppercase font-semibold min-md:w-10/12">
                        <img src="/home/send.svg" alt="" />
                        Send Message
                    </button>

                </form>
            </div>

        </div>
    )
}

export default ContactForm