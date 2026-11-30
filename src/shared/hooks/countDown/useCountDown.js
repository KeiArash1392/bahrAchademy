import { useState, useEffect } from "react";

const useCountDown = ({ start }) => {
    const [timeLeft, setTimeLeft] = useState(start);
    useEffect(()=>{
        if (timeLeft === 0) return
        const x = setTimeout(() => setTimeLeft(timeLeft-1),1000);
        return () => clearTimeout(x);
    },[timeLeft])

    return [timeLeft, ()=>{setTimeLeft(start)}]
};

export default useCountDown