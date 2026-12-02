import { Component } from "react";

// Class component approach
export default class Student extends Component {

    constructor(props) {  // props object
      super(props)
    
      this.state = {
         marks: 80  // state variable
      }
     
      console.log("1.Constructor Called")
    }
    
    //1. it automatically trigger, when component is displayed
    componentDidMount(){
        console.log("componentDidMount-> Component Mounted.. ")
    }

    //2. called when state or props change
     componentDidUpdate(){
          console.log("componentDidUpdate => Component udpated")
     }

    //3. Called just before component is removed
     componentWillUnmount(){
          console.log("componentWillUnmount=> Component Umounted..")
     }
     
     
     increaseMarks = ()=>{
          // update the state variable
          this.setState({
              marks: this.state.marks + 5
          })
         
     }  
  render() {
    console.log("Rendering component..")
    return (
      <div>
          <h2>Student Details</h2>
          <h3> Marks: {this.state.marks}</h3>
          <button onClick={this.increaseMarks}>
              Increment Marks
          </button>
      </div>
    )
  }
}
