import { useState } from "react";
import { HiMagnifyingGlass, HiMiniXMark } from "react-icons/hi2";

const Search = () => {

    const [search, setSearch] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSearchToggle = () => {
        setIsOpen(!isOpen);
    }

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Search:", search)
        setIsOpen(false); 
    }

    return (
        <div className={`flex items-center justify-center w-full trnsition-all duration-300 ${isOpen ? "absolute top-0 left-0 w-full bg-white h-24 z-50" : "w-auto"}`}>
            {isOpen ? (<form onSubmit={handleSearch} className="relative flex items-center w-full justify-center">
                <div className="relative w-1/2">
                    <input
                        type="text"
                        placeholder="Search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-gray-100 px-4 py-3 pl-4 pr-12 rounded-lg focus:outline-none w-full placeholder:text-(--hover)"
                    />

                    <button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-(--hover)">
                        <HiMagnifyingGlass className="h-7 w-7 cursor-pointer absolute right-1.5 top-1/2 -translate-y-1/2 text-(--hover)" />
                    </button>
                </div>

                <button type="button" onClick={handleSearchToggle} className="cursor-pointer pl-2 hover:text-(--hover)">
                    <HiMiniXMark className="h-9 w-9"/>
                </button>
            </form>) : (
                <button onClick={handleSearchToggle}>
                    <HiMagnifyingGlass className="h-7 w-7 text-center cursor-pointer" />
                </button>)}
        </div>
    )
}

export default Search
