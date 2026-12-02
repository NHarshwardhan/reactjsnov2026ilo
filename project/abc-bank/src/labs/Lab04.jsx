import { useState } from 'react';

const sales = [
    { id: 1, month: 'Jan', amount: 40000 },
    { id: 2, month: 'Feb', amount: 35000 },
    { id: 3, month: 'Mar', amount: 52000 },
    { id: 4, month: 'Apr', amount: 47000 },
    { id: 5, month: 'May', amount: 61000 },
    { id: 6, month: 'Jun', amount: 58000 },
];

const RangeSelect = ({value, onChange})=>( //value =3 , onChange = setMonths()

    
     <select value={value} onChange={(e)=>onChange(Number(e.target.value))}>

         <option value={3}>Last 3 months</option>
         <option value={6}>Last 6 months</option>
     </select>

     // <select value=3 onChange={(e)=>setMonths(Number(6))}>
)

const SalesTable = ({rows})=>(
    <table border={1} cellPadding={6}>
           <tbody>
                 {
                    rows.map((r)=>(
                         <tr key={r.id}>
                              <td>{r.month}</td>
                              <td>Rs.{r.amount.toLocaleString('en-IN')}</td>
                         </tr>
                    ))
                 }
           </tbody>
    </table>
)
const SalesTotal = ({rows})=>{
      const total = rows.reduce((sum,r)=> sum + r.amount ,0)
      return <h3>Total: Rs. {total.toLocaleString('en-IN')}</h3>

}

export default function Lab04() { // Parent component

  const [months , setMonths] = useState(3)  
  const rows = sales.slice(-months) // extract last 3 months number of element

  return (
    <div>
         <h2>Sales Report</h2>
         {/* Child Component */}
         <RangeSelect value={months} onChange={setMonths}/>
        
         <SalesTable rows={rows} />
         <SalesTotal rows={rows}/>
    </div>
  )
}
