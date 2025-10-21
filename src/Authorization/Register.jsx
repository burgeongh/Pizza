import "./Register.css"
import "./AuthPage.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { isLogged } from "../features/authSlice/authSlice";


function Register () {
  const back = useNavigate()
  const dispatch = useDispatch()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [password2, setPassword2] = useState("")
  const userData = useSelector((state) => state.verification.verDetails)  

  const handleBack = () => {
    back("/")
  }



   const handleSignUp = (e) => {
    e.preventDefault()
    const exists = userData.find(user => user.email === email) 

    if (exists){
      alert("Error! The accaunt is already registered")
    } else if (password !== password2) {
      alert("Password confirmation failed!")
    } else if (name !== "" && email !== "" && password !== "" && password === password2) {
        dispatch(isLogged({name: name, email: email, password: password, id: Math.random()}))
        alert("Congratulations! The accaunt has been registered. Please Sign In!")
        back("/login")
    } else {
        alert("Input fields must be filled!")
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
                      <h3>Sign Up</h3>
                    </div>
                </div>

                

                <div className="container">

                  <div className="inputContainer">
                      <img src="/name1.png" className="icon2" />
                      <input 
                        type="text" 
                        className="input" 
                        placeholder="Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                  </div>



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

                  <div className="inputContainer">
                      <img src="/lock.png" className="icon2" />
                      <input 
                        type="text" 
                        className="input" 
                        placeholder="Confirm Password" 
                        value={password2}
                        onChange={(e) => setPassword2(e.target.value)}
                      />
                  </div>

                  <button className="largeBtn" onClick={(e) => handleSignUp(e)}>Sign Up</button>
                  
                  <p className="details">Already have an accaunt? <Link to="/login" className="details">Sign In</Link></p>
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



export default Register ;