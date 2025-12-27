const GalleryCard = ({ image, title, description }) => {
    return (
        <div className="min-[375px]:w-11/12 min-[375px]:flex min-[375px]:flex-col min-[375px]:items-center text-center border border-gray-300 min-[375px]:gap-5">
            <img src={image} />
            <span className="min-[375px]:flex min-[375px]:flex-col min-[375px]:gap-2 min-[375px]:pb-5 min-[375px]:w-11/12">
                <h4 className="min-[375px]:text-[20px] font-light" >{title}</h4>
                <p className="text-gray-500 font-light min-[375px]:text-[14px]">{description}</p>
            </span>


        </div>
    )
}

export default GalleryCard