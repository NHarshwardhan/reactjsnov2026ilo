import { useState, useRef, useEffect } from 'react';
const Lab11 = () => {
    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const videoRef = useRef(null);
   
    const [error, setError] = useState('');
    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(false);
    
    // Focus the first field when the page opens
    useEffect(() => {
        emailRef.current.focus();
    }, []);

    
    const handleLogin = (e) => {
        e.preventDefault();
        if (!emailRef.current.value) {
            setError('Email is required');
            emailRef.current.focus();
            return;
        }
        if (!passwordRef.current.value) {
            setError('Password is required');
            passwordRef.current.focus();
            return;
        }
        setError('');
        alert('Logged in');
    };
    const togglePlay = () => {
        const video = videoRef.current;
        if (video.paused) {
            video.play();
            setPlaying(true);
        } else {
            video.pause();
            setPlaying(false);
        }
    };
    const toggleMute = () => {
        videoRef.current.muted = !videoRef.current.muted;
        setMuted(videoRef.current.muted);
    };
    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <p><input ref={emailRef} type="email" placeholder="Email" /></p>
                <p><input ref={passwordRef} type="password" placeholder="Password" />
                </p>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">Login</button>
            </form>
            <h2>Lesson video</h2>
            <video
                ref={videoRef}
                width="100%"
                src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
                onEnded={() => setPlaying(false)}
            />
            <div>
                <button onClick={togglePlay}>{playing ? 'Pause' : 'Play'}</button>{''}
                <button onClick={() => {
                    videoRef.current.currentTime -= 5;
                }}>-5s</button>{' '}
                <button onClick={() => {
                    videoRef.current.currentTime += 5;
                }}>+5s</button>{' '}
                <button onClick={toggleMute}>{muted ? 'Unmute' : 'Mute'}</button>{''}
                <button onClick={() => {
                    videoRef.current.playbackRate = 2;
                }}>2x</button>{' '}
                <button onClick={() => {
                    videoRef.current.playbackRate = 1;
                }}>1x</button>
            </div>
        </div>
    );
};
export default Lab11;