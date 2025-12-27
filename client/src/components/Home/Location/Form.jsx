import { useEffect, useState } from "react"

const Form = () => {
    const [formData, setFormData] = useState()
    const handleSubmit = (e) => {
        e.preventDefault()
        const form = e.target
        setFormData({
            username: form.username.value,
            email: form.email.value,
            message: form.message.value,
        })
    
        form.reset()
    }
 
    useEffect(() => {
        const sendMessage = async () => {
        
            
            try {
                const res = await fetch("https://server-ckz4.onrender.com/message", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                })
                console.log(await res.json())
            }catch(err){
                console.error(err)
            }
        }
        sendMessage()
    }, [formData])
    return (
        <form onSubmit={handleSubmit} className="min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-4 min-[375px]:pt-5">
            <input type="text" placeholder="Your Name" className="pl-3 border border-gray-300 min-[375px]:h-[45px] min-[375px]:w-full" name="username" />
            <input type="email" placeholder="Your Email Address" className=" pl-3 border border-gray-300 min-[375px]:h-[45px] min-[375px]:w-full" name="email" />
            <textarea placeholder="Your message" className="pl-3 border border-gray-300 min-[375px]:h-[100px] min-[375px]:w-full" name="message" />
            <button className="bg-[#deb872] min-[375px]:h-[45px] min-[375px]:flex min-[375px]:items-center justify-center min-[375px]:gap-5 text-white uppercase font-semibold">
                <img src="/home/send.svg" alt="" />
                Send Message
            </button>

        </form>

    )
}
export default Form