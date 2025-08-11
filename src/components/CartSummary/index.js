// Write your code here
import './index.css'
import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const totalAmountList = cartList.map(
        eachData => eachData.price * eachData.quantity,
      )

      const totalAmount = totalAmountList.reduce(
        (accumulator, currentValue) => {
          return accumulator + currentValue
        },
        0,
      )
      return (
        <div className="checkoutContainer">
          <h1 className="totalAmountPara">
            Order Total:
            <span className="totalAmount"> Rs {totalAmount}/-</span>
          </h1>
          <p className="cartCountPara">{cartList.length} items in cart</p>
          <button type="button" className="checkoutBtn">
            checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
