const InputType = ({type,placeholder,id,label,name}) => {
    return (
        <span className="min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-2 min-md:w-6/12 " name={name}>
            <label htmlFor={id} className="text-gray-600">{label}</label>
            <input type={type} placeholder={placeholder} className="pl-5 w-full h-[50px] border border-gray-300" id={id} />
        </span>
    )
}

export default InputType