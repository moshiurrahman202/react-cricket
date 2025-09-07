import './App.css'
import { useState, useEffect } from 'react'
import Header from './Components/Header'
import Banner from './Components/Banner'
import Players from './Components/Players/Players'
import Footer from './Components/Footer'

function App() {
  const [coin, setCoin] = useState(0)
  const [players, setPlayers] = useState([])
  const [s_players, setS_palyers] = useState([])
    useEffect(() => {
        fetch("fake_data.json")
        .then(res => res.json())
        .then(data => setPlayers(data)
        )
    },[])
  const handlecoinincriment =() => {
    setCoin(coin + 1000000)
  }

  // s_players state control
  const handles_players = (item) => {
    const chekid = s_players.some(r => r.id === item.id)
    // const checkprice = 
    if(!chekid && coin >= item.price && s_players.length <= 5){
      setS_palyers([...s_players, item])
      console.log("this is new state: ",s_players);
      
    }else{
      console.log("not fund");
      
    }


  }
  // const handlepurvhaseableornot =  price => {
  //   if(price <= coin){
  //     console.log("big coin", "price: ", price, "coin: ", coin );
  //   }
  //   return console.log("not big coin", "price: ", price, "coin: ", coin );
    
  // }
  // console.log(players);
    // const checkarr = id => players.some(num => num.id === id)
    // if(!checkarr(50)){
    //     console.log("not this items");
        
    // }else{
    //     console.log("has this items");
        
    // }

  return (
    <>
      <Header coin={coin}></Header>
      <Banner handlecoinincriment={handlecoinincriment}></Banner>
      <Players s_players={s_players} players={players} handles_players={handles_players}></Players>
      <Footer></Footer>
    </>
  )
}

export default App
