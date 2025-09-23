import  "./signUp.css";
import { useState } from "react";
export default function signUP({ goToHomePage }) {
    const [handleFormSubmit, setHandleFormSubmit] = useState([])
    function handle(e){
        e.preventDefault();
        const formData = new FormData(e.target);
        const receivedData = formData.get("texts");
        setHandleFormSubmit((prevHandle) => [...prevHandle,receivedData])
        console.log("sdg",handleFormSubmit);
        goToHomePage();
    }
    return(
        <>
        <div className="overlay"></div>
        <div className="signUp"> 
            <form onSubmit={handle}>
                <label htmlFor="texts">username</label>
                <input type="text" name="texts" id="" />
            <label htmlFor="pasword">Password</label>
            <input type="password" name="password" id="" />
            <button
            className="signUp-button"
            type="submit">sign up</button>
        </form>
        </div>
        </>
    )
}