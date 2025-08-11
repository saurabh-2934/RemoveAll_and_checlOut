import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  //   TODO: Add your code for remove all cart items, increment cart item quantity, decrement cart item quantity, remove cart item
  removeCartItem = id => {
    const {cartList} = this.state

    const filteredItem = cartList.filter(eachData => eachData.id === id) // finding the item which is equal to given id

    const itemPosition = cartList.indexOf(filteredItem[0]) // geting the index of given id

    if (itemPosition > -1) {
      cartList.splice(itemPosition, 1) // deleting the item from the list
    }

    this.setState({cartList}) // updating the list
  }

  newDataReturn = (updateQuantity, id) => {
    const {cartList} = this.state

    const availableItem = cartList.filter(eachData => eachData.id === id)

    const newListItem = {
      id: availableItem[0].id,
      availability: availableItem[0].availability,
      brand: availableItem[0].brand,
      description: availableItem[0].description,
      imageUrl: availableItem[0].imageUrl,
      price: availableItem[0].price,
      quantity: updateQuantity,
      rating: availableItem[0].rating,
      title: availableItem[0].title,
      totalReviews: availableItem[0].totalReviews,
    }
    return newListItem
  }

  addCartItem = product => {
    const {cartList} = this.state

    const availableItem = cartList.filter(
      eachItem => eachItem.id === product.id,
    )

    if (availableItem.length > 0) {
      const updateQuantity = availableItem[0].quantity + product.quantity

      const newListItem = this.newDataReturn(updateQuantity, product.id)

      // find the index
      const indexOfItem = cartList.indexOf(availableItem[0])

      // delete existing data and update new data with quantity
      if (indexOfItem > -1) {
        cartList.splice(indexOfItem, 1, newListItem)
      }

      this.setState({cartList})
    } else {
      this.setState(prevState => ({cartList: [...prevState.cartList, product]}))
      //   TODO: Update the code here to implement addCartItem
    }
  }

  incrementCartItemQuantity = id => {
    const {cartList} = this.state

    const filteredData = cartList.filter(eachData => eachData.id === id)

    const updatedQuantity = filteredData[0].quantity + 1
    const updatedQuantityData = this.newDataReturn(updatedQuantity, id)

    const indexOfItem = cartList.indexOf(filteredData[0])

    if (indexOfItem > -1) {
      cartList.splice(indexOfItem, 1, updatedQuantityData)
    }

    this.setState({cartList})
  }

  decrementCartItemQuantity = id => {
    const {cartList} = this.state

    const filteredData = cartList.filter(eachData => eachData.id === id)

    if (filteredData[0].quantity > 1) {
      const updatedQuantity = filteredData[0].quantity - 1
      const updatedQuantityData = this.newDataReturn(updatedQuantity, id)

      const indexOfItem = cartList.indexOf(filteredData[0])

      if (indexOfItem > -1) {
        cartList.splice(indexOfItem, 1, updatedQuantityData)
      }

      this.setState({cartList})
    } else {
      this.removeCartItem(id)
    }
  }

  removeAllCartItems = () => {
    const {cartList} = this.state

    cartList.splice(0, cartList.length)

    this.setState({cartList})
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
