import { useState } from 'react';
import HeaderClock from './HeaderClock';

function Header() {
    const [showClock, setShowClock] = useState(true);

    return (
        <header className="header">
            <h1>CourseHub</h1>

            <p>Learn IT skills from expert trainers</p>

            {showClock && <HeaderClock />}

            <button onClick={() => setShowClock(!showClock)}>
                {showClock ? 'Hide clock' : 'Show clock'}
            </button>
        </header>
    );
}
export default Header;
