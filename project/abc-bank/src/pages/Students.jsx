import { Outlet } from "react-router-dom";

const Students = () => {
    return(

        <div>
                  <h2>Student List Page</h2>

                  {/* display the child/Nested Route component here */}
                  {/* <Outlet/> : it is like a placeholder that changes when the route parameter changes */}
                  <Outlet/> 

        </div>
    )  

    
};
export default Students;