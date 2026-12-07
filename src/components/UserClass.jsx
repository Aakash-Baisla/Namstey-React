import React from "react";

class UserClass extends React.Component{

    constructor(props){
        super(props)

        this.state = {
            count: 0,
            count2: 1
        }

        

        // console.log("Child Constructor")
    }
    componentDidMount(){
            // console.log("Child Component Mounted")
        }
     /** Initially we had no functional component, no hooks, so let see how we do  */
    render(){
        console.log("Child Render")
        /** we can destructure also */
        const {name} = this.props
        const {count, count2} = this.state
        return(
        <div className="user-card">
            <h3>Count: {count}</h3>
            <h3>Count: {count2}</h3>
            <button onClick={()=>{
                // NEVER EVER UPDATE STATE VARIABLE DIRECTLY
                this.setState({ /** this is used to setState  also react will re rendering the component*/
                    count: this.state.count+ 1,
                    /** if we have to update the count 2 also */
                    count2 : this.state.count2 +1
                })
            }}>UPDATE</button>
            <h2>Name:{name}  </h2>
            <h3>Location : Ghaziabad</h3>
            <h4>Contact : baislaakash5027@gmail.com</h4>
        </div>
        )
    }
}

export default UserClass