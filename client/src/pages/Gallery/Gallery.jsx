import Header from "../../components/Header"
import PageBanner from "../../components/PageBanner"
import { useState, useEffect, useContext } from "react"
import { fetchData } from "../../utils/fetchData"
import { AuthContext } from "../../context/AuthContext"
import CategoryButtons from "../../components/Gallery/CategoryButtons"
import GalleryCard from "../../components/Gallery/GalleryCard"
import Footer from "../../components/Footer/Footer"
const Gallery = () => {
    const [gallery, setGallery] = useState([])
    const { getCategories, categories, selectCategory, setSelectedCategory, selectedCategory } = useContext(AuthContext)
    const [category, setCategory] = useState([])

    useEffect(() => {
        fetchData("https://server-2-bey2.onrender.com/gallery").then((data) => {
            setGallery(data)
            getCategories(data)
        })
    }, [])


    useEffect(() => {
        if (selectCategory) {
            setCategory(gallery.filter(item => item.category === selectedCategory))
        }
    }, [selectedCategory])

    return (
        <div className="min-xl:flex min-xl:flex-col min-xl:items-center">
            <Header />
            <PageBanner title="Gallery" background="/home/zante3.jpg" />

            <CategoryButtons categories={categories} selectedCategory={selectedCategory} selectCategory={selectCategory} setSelected={setSelectedCategory} />
            <div className="min-[375px]:flex min-[375px]:flex-col min-[375px]:items-center min-[375px]:pt-10 min-[375px]:gap-8 min-[375px]:pb-10 min-md:grid min-md:grid-cols-2 justify-items-center min-lg:grid-cols-3 min-lg:gap-3 min-xl:grid-cols-4 min-xl:w-10/12">
                {selectedCategory === "All" ? (
                    gallery.map((item) => {
                        return (
                            <GalleryCard image={item.image} title={item.title} description={item.description} />
                        )
                    })
                ):(
                    category.map((item) => {
                        return (
                            <GalleryCard image={item.image} title={item.title} description={item.description} />
                        )
                    })
                )
            }
            </div>
            <Footer />
        </div>
    )
}

export default Gallery