import "./Main.css"
import { useSelector, useDispatch } from "react-redux";
import {addCard} from "../features/cardSlice/cardSlice"
import { useState } from "react";


function Main () {
  const dispatch = useDispatch()
  const pizzaData = useSelector((state) => state.data.items)
  const basket = useSelector((state) => state.basket.cards)
  
  
  const isLogged = useSelector((state) => state.verification.value)
  let [search, setSearch] = useState('')
  
  const handleAdd = (pizza) => {
    if (isLogged){
      dispatch(addCard(pizza))
      alert(`${pizza.name} is added to the basket` )
    } else{
      alert('Please Log in')
    }
  }
  
  const pizzas = pizzaData.filter(pizza => 
    pizza.name.toLowerCase().includes(search.toLowerCase())
  ) || pizzaData

  return(
    <>
    <main>
      <div className="RenderContainer">
          
          <div className="holdInput">
            <input 
              type="text" 
              className="search" 
              placeholder="Search Pizza"
              onChange={(e) => setSearch(e.target.value)}
              value={search || ""}
            />
          </div>
          

          <div className="productsRender">
            { pizzas.map((pizza) => (

              <div className="product" key={pizza.id}>
                  <img src={pizza.image} />
                  <h3>{pizza.name}</h3>
                  <p className="details">{pizza.description}</p>
                  <p className="price">{(pizza.price/100).toFixed(2)}$</p>
                  <button onClick={() => handleAdd(pizza)}>Add to Basket</button>
              </div>

            ))
            }


        </div>
      </div>
      
    </main>
    </>
  )
}

export default Main;

