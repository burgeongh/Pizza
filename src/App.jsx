import "./App.css"
import {Routes, Route} from "react-router-dom"
import Header from "./components/Header"
import Main from "./components/Main"
import Footer from "./components/Footer"
import Login from "./Authorization/Login"
import Register from "./Authorization/Register"
import Basket from "./Basket/Basket"

function App () {

  return(
    <>
      <div className="App">
        

        <Routes>

          <Route 
            path="/" 
            element={
              <>
                <Header />
                <Main />
                <Footer />
              </>   
            }
          />

          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
          <Route path="/basket" element={<Basket />}/>
        </Routes>
        
        
      </div>
      
    </>
  )
}

export default App;