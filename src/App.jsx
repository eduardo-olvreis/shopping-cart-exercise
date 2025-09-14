import ShoppingCart from "./components/ShoppingCart/ShoppingCart"
import produtos from "./data/produtos.json"

export default function App() {
  return(
    <div className="App">
      <ShoppingCart produtos={produtos}></ShoppingCart>
    </div>
  )
}
