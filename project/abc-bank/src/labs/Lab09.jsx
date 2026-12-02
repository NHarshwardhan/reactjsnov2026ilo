import { useState, useRef, useEffect } from 'react';
const Lab09 = () => {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);
    const timerRef = useRef(null);

    const renderCount = useRef(0);
    useEffect(()=>{
        renderCount.current += 1;
    },[renderCount])

    const start = () => {
        if (timerRef.current) return; // already running
        setRunning(true);
        timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    };
    const stop = () => {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setRunning(false);
    };
    const reset = () => {
        stop();
        setSeconds(0);
    };
    // Cleanup if the component is removed while running
    useEffect(() => () => clearInterval(timerRef.current), []);
    
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    
    const ss = String(seconds % 60).padStart(2, '0');
    
    return (
        <div>
            <h2>Stopwatch</h2>
            <h1>{mm}:{ss}</h1>
            <button onClick={start} disabled={running}>Start</button>{' '}
            <button onClick={stop} disabled={!running}>Stop</button>{' '}
            <button onClick={reset}>Reset</button>
            {/* <p>Component rendered {renderCount.current.value} times</p> */}
        </div>
    );
};
export default Lab09