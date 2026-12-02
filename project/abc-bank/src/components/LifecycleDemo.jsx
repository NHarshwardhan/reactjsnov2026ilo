import { useState, useEffect } from 'react';

function LifecycleDemo() {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('MOUNT: component appeared');
        return () => console.log('UNMOUNT: component removed');
    }, []); // render only once , in the begining when component load
    
    useEffect(() => {
        console.log('UPDATE: count is now', count);
    }, [count]); // re-render after every changes happen to count state

    return (
        <div>
            <p>Lifecycle count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Add 1</button>
        </div>
    );
}
export default LifecycleDemo;