import CategoryButton from "./CategoryButton"

const CategoryButtons = ({categories,selectedCategory,selectCategory,setSelected}) => {
    return(
        <div className="flex min-[375px]:flex-wrap min-[375px]:gap-2 min-[375px]:justify-center min-[375px]:pt-10 ">
            <button onClick={()=>setSelected("All")} className={`${selectedCategory === "All" ? "bg-[#2c86bd]" : "bg-[#deb86d]"} transition-all duration-200 text-white min-[375px]:h-[30px] min-[375px]:w-[100px]`}>All</button>
            {categories.map((category) => (
                <CategoryButton key={category} category={category} selectCategory={selectCategory} selectedCategory={selectedCategory} />
            ))}
        </div>
    )

}

export default CategoryButtons