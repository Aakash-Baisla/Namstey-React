import React from "react";

class UserClass extends React.Component{

    constructor(props){
        super(props)

        this.state = {
            userInfo: {
                name : "Unknown",
                Location: "Space",
                avatar_url : "http://dummyphoto.com"
            }
        }
        
        

        // console.log("Child Constructor")
    }
   async componentDidMount(){
            // console.log("Child Component Mounted")
            // const data = await fetch("https://api.github.com/users/Aakash-Baisla")
            // const json = await data.json()
            // // console.log(json)

            // this.setState({
            //     userInfo :  json
            // })
            // console.log(json)


        }
     /** Initially we had no functional component, no hooks, so let see how we do  */
    render(){
        console.log("Child Render")
        /** we can destructure also */
        
        const {name, created_at,avatar_url} = this.state.userInfo

        return(
        <div className="user-card">
            <img className="user-photo" src={avatar_url} alt="im"  />
            <h2>Name:{name}  </h2>
            <h3>created_at : {created_at}</h3>
            <h4>Contact : baislaakash5027@gmail.com</h4>
        </div>
        )
    }
}

export default UserClass