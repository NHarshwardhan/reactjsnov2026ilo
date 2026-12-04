import axios from "axios"
import { useEffect, useState } from "react"

// Custom Hook
const useUsers = ()=>{

        const [users, setUsers] = useState([])
        const [loading , setLoading] = useState(true)

        useEffect(()=>{
         
        axios.get("https://dummyjson.com/users")
             .then((response)=>{
                 setUsers(response.data.users)
             })
             .catch((error)=>console.log(error.message))
             .finally(()=> setLoading(false))

    },[])

    return {users,loading}
}

export default useUsers
