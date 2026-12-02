import { useState } from "react";


export default function Lab01() {
  
   console.log('Lab01 rendered')
   const [email, setEmail] = useState('');
   const isValid = email.includes('@') && email.includes('.')

   const handleControlled = (e)=>{
        e.preventDefault()
        alert('Controlled '+ email)
      
   }

   const handleUncontrolled = (e)=>{
      e.preventDefault()
      const data = new FormData(e.target)
      
      // convert FormData into normal Javascript object
      const formdata = Object.fromEntries(data.entries())
      alert('Uncontrolled: '+ formdata.email)


   }

  return (
    <div>
         

            <h2>Uncontrolled Component </h2>
            <form onSubmit={handleUncontrolled}>
               <input name="email" type="email" placeholder="email" />
               <button type="submit">Subscribe</button>

            </form>

             <h2>Controlled Component</h2>
             <form onSubmit={handleControlled}>
                  <input type="text" placeholder="Email" onChange={(e)=> setEmail(e.target.value)} />

                  <button type="submit" disabled={!isValid} >Subscribe</button>

                  {
                    email && !isValid && <span style={{color:'red'}}>Enter a valid email</span>
                  }
             </form>
          
    </div>
  )
}
