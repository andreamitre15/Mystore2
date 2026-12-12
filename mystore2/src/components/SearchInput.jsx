import { useRef } from "react";

const SearchInput = () => {
    const inputRef = useRef("");

    const handleInput = () => {
        console.log(inputRef.current.value);
    }

    return (
        <input
            ref={inputRef}
            type="text"
            placeholder="search..."
            className="px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
            onInput={handleInput}
            />
    );
}

export default SearchInput;