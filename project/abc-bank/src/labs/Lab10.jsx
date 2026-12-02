import { useState, useRef, useEffect } from 'react';
const Lab10 = () => {
    const [messages, setMessages] = useState(['Welcome to support chat']);
    const [text, setText] = useState('');
    
    const bottomRef = useRef(null);
    const keyRef = useRef(null);
    
    // Runs after every new message
    useEffect(() => {
        bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const send = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        // spread operator
        setMessages([...messages, text]); // ...message: - keep the previous/old data in message state and add new one
        // ['Welcome to support chat', "Where is the bottle"]
        setText('');
    };
    const copyKey = () => {
        keyRef.current.select();
        navigator.clipboard.writeText(keyRef.current.value);
        console.log('Input node:', keyRef.current);
    };
    return (
        <div>
            <h2>Support chat</h2>
            <div style={{
                height: 120, overflowY: 'auto', border: '1px solid #ccc',
                padding: 8
            }}>
                {messages.map((m, i) => <p key={i}>{m}</p>)}
                <div ref={bottomRef} />
            </div>
            <form onSubmit={send}>
                <input value={text} onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message" />
                <button type="submit">Send</button>
            </form>
            <h2>API key</h2>
          
            <input ref={keyRef} readOnly value="sk-demo-1234-abcd-5678" />{' '}
            
            <button onClick={copyKey}>Copy</button>
        </div>
    );
};
export default Lab10;
