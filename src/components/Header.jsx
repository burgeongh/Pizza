import "./Header.css"
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { unLogg } from "../features/authSlice/authSlice";

function Header () {
  const dispatch = useDispatch()
  const userData = useSelector((state) => state.verification.verDetails) 
  const userName = useSelector((state) => state.verification.name)
  
  const navigate = useNavigate();

  const handleSignIn = () => {
    navigate("/login")
  }

  const handleSignUp = () => {
     navigate("/register")
  }

  const handleSignOut = () => {
    alert('You have Signed Out')
    dispatch(unLogg())
  }

  const isLogged = useSelector((state) => state. verification.value)

  const handleBasket = () => {
    if(isLogged){
      navigate("/basket")
    } else{
      alert("Please log in")
    }
    
  }

  return(
    <>
      <header>
        <div className="logo">    
          <h1>Pizza</h1>
          <img src="/logo.png" className="icon"/>
        </div>

        <div className="more">
          {isLogged? <button onClick={() => handleSignOut()}>Sign Out</button> : null}

          {isLogged ? <p className="details">Hello {userName}</p> : 
            <button 
              className="AuthBtn"
              onClick={handleSignIn}
              >
                Sign In
            </button>
          }

          {isLogged ? null : 
            <button 
              className="AuthBtn"
              onClick={handleSignUp}
              >
                Sign Up
            </button>
          }
          
            <img src="/basket1.png" className="icon2 basket" onClick={handleBasket}/>
          
        </div>



      </header>
    </>
  )
}

export default Header;