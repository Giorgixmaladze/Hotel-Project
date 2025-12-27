const CategoryButton = ({category, selectedCategory ,selectCategory}) => {
    return(
        <button onClick={() => selectCategory(category)} className={`${selectedCategory === category ? "bg-[#2c86bd]" : "bg-[#deb86d]"} transition-all duration-200 text-white min-[375px]:h-[30px] min-[375px]:w-[100px]`}>
            {category}
        </button>
    )
}

export default CategoryButton