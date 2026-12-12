import { useState, useEffect} from "react";


const Counter = () => {
    const [count, setCount] = useState(1);

    useEffect(() => {
        console.log("Counter mounted");
        return () => {
            console.log("Counter unmounted");
        }
    }, [count]);


    const handleIncrease = () => {
        setCount(count + 1);
    };

    const handleDecrease = () => {
        if (count > 1) {
            setCount(count - 1);
        }
    };

    return (
        <div>
            <p> {count}</p>
            <div className="flex gap-2">
            <button className="mt-3 w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 transition" onClick={handleIncrease}> + </button>
            <button className="mt-3 w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 transition" onClick={handleDecrease}> - </button>
            <button className="mt-3 w-full bg-pink-500 text-white py-2 rounded-md hover:bg-pink-600 transition">Add to cart</button>
            </div>
        </div>
    );
};

export default Counter;