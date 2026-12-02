import { useState } from 'react';
import CourseCard from './components/CourseCard'
import courses from './data/courses'
import EnquiryForm from './components/EnquiryForm';

export default function App() {

  const [learnerName, setLearnerName] = useState('');

  const [totalEnrolled, setTotalEnrolled] = useState(0);

  const handleEnrollParent = (courseId)=>{
    setTotalEnrolled((n) => n + 1);
    console.log('Enrolled in course id', courseId);

  }


  return (
    <div>


      
      <h2>
         Total Enrollment : {totalEnrolled}
         {totalEnrolled > 0 ? <p>You are enrolled in {totalEnrolled} course(s).</p> :
<p>Pick a course to get started.</p>}

      </h2>
      {
        courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onEnroll = {handleEnrollParent}
          />
        ))
      }



    </div>
  )
}
