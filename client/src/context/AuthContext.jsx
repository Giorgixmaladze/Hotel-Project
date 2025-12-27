import { useState, createContext } from "react";

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    const [currPage, setCurrPage] = useState("")
    const [categories, setCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState("All")
    const changePage = (e) => {
        setCurrPage(e.target.textContent)

    }

    const getCategories = (arr) => {
        const uniqueCategories = [...new Set(arr.map(item => item.category))]
        setCategories(uniqueCategories)
    }
    const selectCategory = (category) => {
        setSelectedCategory(category)
    }


    return (
        <AuthContext.Provider value={{ currPage, changePage, getCategories, selectCategory,setSelectedCategory, selectedCategory, categories }} >{children}</AuthContext.Provider>
    )
}

export default AuthProvider