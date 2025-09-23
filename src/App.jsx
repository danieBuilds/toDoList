import './App.css'
import { useState } from "react";
import Homepage from "./HomePage";
import SignUp from "./signUp";
function App() {
  const [currentPage, setCurrentPage] = useState("Home")
  return (
    <>
    
    {currentPage === "signUp" && <SignUp 
    goToHomePage ={()=> setCurrentPage("Home")}
    
    />
    }
    {currentPage === "Home" && < Homepage
    goToSignUpPage = { ()=> setCurrentPage("signUp")}
    
    />}
    {currentPage === "signUp"&& <Homepage/>}
    </>
  )
}

export default App
