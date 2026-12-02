import { useState } from 'react';

function FunctionCounterDemo() {
    
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <p>Function count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Add 1</button>
            <button onClick={() => {
                setCount(count + 1); setCount(count + 1);
            }}>Add 2 (wrong)</button>
            <button onClick={() => {
                setCount((c) => c + 1); setCount((c) => c +
                    1);
            }}>Add 2 (right)</button>
        </div>
    );
}
export default FunctionCounterDemo;
