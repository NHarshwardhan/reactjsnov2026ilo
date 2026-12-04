import { useParams } from "react-router-dom"

export default function StudentDetails() {
  
    // access the route parameter i.e. id
     const {id} =  useParams() 

  return (
    <div>
          <hr />
          <h4> Student Details Page</h4>
          <p>Student Id: {id}</p>
    </div>
  )
}
