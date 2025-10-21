import "./Login.css"
import "./AuthPage.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Logged } from "../features/authSlice/authSlice";

function Login () {
  const back = useNavigate()
  const dispatch = useDispatch()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const userData = useSelector((state) => state.verification.verDetails)  
  
  const handleBack = () => {
    back("/")
  }

  const handleSignIn = (e) => {
    e.preventDefault()

    const exists = userData.find(user => user.email === email) 
  
    if(exists){
      if(exists.password === password){
        dispatch(Logged())
        alert("Congratulations! You successfully signed in!")
        back('/')
      } else{
        alert('Wrong Password!')
      }
      
    } else{
      alert("The accaunt is not registered. Please Sign Up!")
    }
  }

  return(
    <>
      <div className="AuthPage">
          
            <form className="AuthForm">

              <div className="top">
                <div className="title">
                    <div className="subTitle">
                      <h1>Pizza</h1> 
                      <img src="/logo.png" className="icon"/>
                    </div>

                    <div>
                      <h3>Sign In</h3>
                    </div>
                </div>

                <div className="container">
                  <div className="inputContainer">
                      <img src="/mail.png" className="icon2"/>
                      <input 
                        type="text" 
                        className="input" 
                        placeholder="Email"
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        />
                  </div>

                  <div className="inputContainer">
                      <img src="/lock.png" className="icon2" />
                      <input 
                        type="text" 
                        className="input" 
                        placeholder="Password"
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        />
                  </div>

                  <button className="largeBtn" onClick={(e) => handleSignIn(e)}>Sign in</button>
                  
                  <p className="details">Do not have an accaunt? <Link to="/register" className="details">Sign Up</Link></p>

                  
                </div>

               

              </div>

              <div className="absolute">
                  <img src="/back1.png" className="icon2" onClick={handleBack}/>
              </div>
            </form>
          
      </div>
    </>
  )
}



export default Login ;