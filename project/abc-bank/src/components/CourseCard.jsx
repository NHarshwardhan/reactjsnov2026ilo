import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

function CourseCard(props) {

    let { title, id, trainer, duration, level, price, seats, isNew = false } = props.course

    const [seatsLeft, setSeatsLeft] = useState(seats);

    const [saved, setSaved] = useState(false);

    const [showDetails, setShowDetails] = useState(false)

    const [enrolled, setEnrolled] = useState(false);


    useEffect(() => {
        console.log(`${title}: seats left is now ${seatsLeft}`);
    }, [title, seatsLeft]);
    // It says:- re-render only when title changed or when seatleft state changes


    const handleEnroll = () => {
        setSeatsLeft(seatsLeft - 1);
        setEnrolled(true);

        props.onEnroll(id);


    }

    const handleCancel = () => {
        setSeatsLeft(seatsLeft + 1);
        setEnrolled(false);
        // onCancel(id);
    }


    const handleSave = () => {
        setSaved(!saved);

    }

    return (
        <div className="course-card">
            <h3>
                {title} {isNew && <span className="badge">NEW</span>}
            </h3>
            <h6>Trainer: {trainer}</h6>
            <h6>Level: {level}</h6>

            {showDetails && (
                <div className="details">
                    <p>Duration: {duration} {duration === 1 ? 'day' : 'days'}</p>
                    <p>Price: Rs. {price.toLocaleString('en-IN')}</p>
                </div>
            )}
            <button onClick={() => setShowDetails(!showDetails)}>
                {showDetails ? 'Hide details' : 'Show details'}
            </button>

            <h6>Seats left:  {seatsLeft} {seatsLeft > 0 && <p>Seats are available</p>}</h6>

            {/* <button onClick={() => setSeatsLeft(seatsLeft - 1)}>Enroll</button> */}

            {/* <button onClick={handleEnroll}>Enroll</button>
            <button onClick={handleSave}>{saved ? 'Saved' : 'Save'}</button> */}


            {enrolled && <button onClick={handleCancel}>Cancel enrollment</button>}

            {!enrolled && seatsLeft > 0 && <button onClick= {handleEnroll}>Enroll</button>}
            
            {!enrolled && seatsLeft === 0 && <p className="soldout">Sold out</p>}
            
            <button onClick={handleSave}>{saved ? 'Saved' : 'Save'}</button>

        </div>
    );
}
CourseCard.propTypes = {
    id: PropTypes.number.isRequired,
    onEnroll: PropTypes.func.isRequired,
    title: PropTypes.string.isRequired,
    trainer: PropTypes.string.isRequired,
    duration: PropTypes.number.isRequired,
    level: PropTypes.oneOf(['Beginner', 'Intermediate',
        'Advanced']).isRequired,
    price: PropTypes.number.isRequired,
    seats: PropTypes.number.isRequired,
    isNew: PropTypes.bool,
};
export default CourseCard;
