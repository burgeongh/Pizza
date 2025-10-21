import "./Basket.css"
import { useNavigate } from "react-router-dom";
import {useSelector, useDispatch} from "react-redux"
import { addCard } from "../features/cardSlice/cardSlice";
import { removeCard } from "../features/cardSlice/cardSlice";





function Basket () {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const Price = useSelector((state) => state.basket.totalPrice)
  console.log(Price);
  

  let handleBack = () => {
    navigate('/')
  }

  const basket = useSelector((state) => state.basket.cards)


  const handleIncrement = (pizza) => {
    dispatch(addCard(pizza))
  } 

  const handleDecrement = (pizza) => {
    dispatch(removeCard(pizza))
  } 

  const handleConfirm = () => {
    alert("Confirmation is successful! Please Wait! We will call you in a minute! ");
  }
  

  return(
    <>
      <div className="BasketPage">
        <div className="basketHeader">
          

          <div className="leftCont">
            <h1>Pizza</h1>
            <img src="/logo.png" className="icon" />
          </div>

          <div className="rightCont" onClick={handleBack}>
            <img src="/back1.png" className="icon" />
          </div>
          
        </div>

        <div className="basketMain">

          <div className="confirmPurchase">
              <h1>Confirm Puchase</h1>

              <div className="orderTable">

                <div className="tableHeader">
                  <span>Pizza</span>
                  <span>Quantity</span>
                  <span>Price</span>
                </div>

                {basket.map((pizza) => (
                  <div className="tableRow" key={pizza.id}>
                    <span>{pizza.name}</span>
                    <span>{pizza.quantity}</span>
                    <span>{((pizza.price*pizza.quantity)/100).toFixed(2)}$</span>
                  </div> 
                ))}

                  <div className="tableRow">
                    <span>Total price:</span>
                    {/* <span></span> */}
                    <span>{(Price/100).toFixed(2)}$</span>
                  </div>
              </div>
          </div>




          <div className="orderList">
           <h1>Orders</h1>

            {basket.map((pizza) => (

              <div className="order" key={pizza.id}>
                <img src={pizza.image}/>
                <p className="title">{pizza.name}</p>
                <p className="details">{pizza.description}</p>
                <p className="price">{(pizza.price/100).toFixed(2)}$</p>

                <div className="orderFooter">
                  <button className="removeBtn" onClick={() => handleDecrement(pizza)}>—</button>

                   
                  <span className="special">{pizza.quantity}</span>


                  <button className="addBtn" onClick={() => handleIncrement(pizza)}>+</button>
                </div>
            
              </div>

            ))}


          


         </div>


      </div>

        

      <div className="basketFooter">

        

        <button className="confirmBtn" onClick={() => handleConfirm()}>
          Confirm
        </button>

        <p className="special">{(Price/100).toFixed(2)}$</p>
      </div>


        
      </div>
    </>
  )
}

export default Basket;


