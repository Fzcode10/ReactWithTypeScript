import './App.css'
import { ChaiCard } from './components/ChaiCard'
import { Counter } from './components/Counter'
import type { Chai } from './types'
import { ChaiList } from './components/ChaiList'
import { OrderForm } from './components/OrderForm'
import { Card } from './components/Card'

const menu: Chai[] = [
  {id: 1, name: "Masala", price: 25},
  {id: 2, name: "Cutting", price: 15}
]

function App() {

  return (
    <>
      <div>
        <h1>React With TypeScript</h1>
        <ChaiCard
          name="Headphone"
          price={399}
        />

        <ChaiCard
          name="Phone"
          price={12067}
        />
      </div> 

      <div>
        <Counter />
      </div>

      <div>
        <ChaiList items={menu}/>
      </div>

      <div>
        <OrderForm 
        onSubmit={(order) => 
          console.log("Placed", order.name, order.cups)
        }
        />
      </div>

      <hr />

      <div>
        <Card 
        title="TypeScript with react"
        footer={<button>Click here</button>}
        />
      </div>
    </>
  )
}

export default App
