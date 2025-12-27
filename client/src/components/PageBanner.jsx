import { Link, useLocation } from "react-router-dom"

const PageBanner = ({ title, background }) => {
  const location = useLocation()
  const path = location.pathname.split("/").filter(Boolean)

  return (
    <section
      className="w-full h-[250px] flex flex-col justify-center items-start px-10 text-white relative"
      style={{
        backgroundImage: `linear-gradient(rgba(64, 27, 78, 0.6), rgba(64, 27, 78, 0.6)), url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h1 className="text-4xl font-light mb-3">{title}</h1>
      <div className="flex gap-2 text-sm">
        <Link to="/" className="hover:text-[#deb86d]">Home</Link>
        {path.map((segment, index) => (
          <span key={index} className="flex gap-2 items-center">
            <span>/</span>
            <span className={index === path.length - 1 ? "text-[#deb86d]" : ""}>
              {segment.charAt(0).toUpperCase() + segment.slice(1)}
            </span>
          </span>
        ))}
      </div>
    </section>
  )
}

export default PageBanner