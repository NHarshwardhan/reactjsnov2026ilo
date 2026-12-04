import { useEffect, useState } from "react"
import useUsers from "./hooks/useUsers"

export default function UserList() {
  
    const {users, loading} = useUsers()

    const [error, setError] = useState("")



  if(loading){
      return <p>Loading students...</p>
  }
  if(error){
      return <h3>Error: {error}</h3>
  }

  return (
    <div>
          <h2>Student List</h2>
          <ul>
          {
             users && users.map((u)=>(
                  <li key={u.id}>
                      {u.firstName} {u.lastName}
                  </li>
             ))
          }
          </ul>
    </div>
  )
}
