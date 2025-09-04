import './App.css'
import Header from './Components/Header'
import Banner from './Components/Banner'
import Players from './Components/Players/Players'
import { useState } from 'react'

function App() {
  const [coin, setCoin] = useState(0)
  const handlecoin =() => {
    setCoin(coin + 100000)
  }

  return (
    <>
      <Header coin={coin}></Header>
      <Banner handlecoin={handlecoin}></Banner>
      <Players></Players>
    </>
  )
}

export default App
