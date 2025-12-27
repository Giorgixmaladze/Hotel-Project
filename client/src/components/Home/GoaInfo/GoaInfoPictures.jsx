const GoaInfoPictures = ({ url }) => {
    return (
        <div className="w-[180px] h-[180px] bg-[#32cbfc] flex justify-center items-center rounded-[50%] min-xl:w-[350px] min-xl:h-[350px]">
            <img className="w-[150px] h-[150px] rounded-[50%] min-xl:w-[300px] min-xl:h-[300px]" src={url} alt="" />
        </div>
    )
}

export default GoaInfoPictures