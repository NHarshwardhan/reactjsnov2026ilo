import { useState, useEffect } from "react";

export default function HeaderClock() {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => setTime(new Date()), 1000);
        console.log("Clock timer started");
        
        return () => {
            clearInterval(timerId);
            console.log("Clock timer cleared");
        };
        
    }, []);

    
    return <p className="clock">{time.toLocaleTimeString()}</p>;
}
