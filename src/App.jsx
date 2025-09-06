import './App.css'
import Header from './Components/Header'
import Banner from './Components/Banner'
import Players from './Components/Players/Players'
import { useState, useEffect } from 'react'

function App() {
  const [coin, setCoin] = useState(0)
  const [players, setPlayers] = useState([])
    // const [s_players, setS_palyers] = useState([])
    useEffect(() => {
        fetch("fake_data.json")
        .then(res => res.json())
        .then(data => setPlayers(data)
        )
    },[])
  const handlecoin =() => {
    setCoin(coin + 1000000)
  }
  // const handlepurvhaseableornot =  price => {
  //   if(price <= coin){
  //     console.log("big coin", "price: ", price, "coin: ", coin );
  //   }
  //   return console.log("not big coin", "price: ", price, "coin: ", coin );
    
  // }

  return (
    <>
      <Header coin={coin}></Header>
      <Banner handlecoin={handlecoin}></Banner>
      <Players players={players}></Players>
    </>
  )
}

export default App
