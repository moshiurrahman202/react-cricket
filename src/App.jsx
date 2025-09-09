import { useState, useEffect } from 'react'
import Header from './Components/Header'
import Banner from './Components/Banner'
import Players from './Components/Players/Players'
import Footer from './Components/Footer'
import {toast, ToastContainer } from 'react-toastify';

function App() {
  document.title = "My Cricket App 🏏"; 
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
    const newcoin = coin + 1000000
    setCoin(newcoin)
    toast.success(`Claim Successful ${newcoin} Coin! 🎉`)
  }

  // s_players state control
  const handles_players = (item) => {
    const chekid = s_players.some(r => r.id === item.id)
    // const checkprice = 
    if(!chekid && coin >= item.price && s_players.length <= 5){
      const newcoin = coin - item.price
      setCoin(newcoin)
      setS_palyers([...s_players, item])
      toast.success(`Successful your are choose ${item.name} remaining coin ${newcoin} Coin! 🎉`)

      // console.log("this is new state: ",s_players);      
    }else{
      // console.log("not fund");
      toast.warning("Condition are not fulfil ❌")
      
    }
  }
  const deleteandupdate = id => {
    // console.log("current list", s_players);
    const remaininglist = s_players.filter(item => item.id !== id)
    setS_palyers(remaininglist)
    // console.log("remaining data",remaininglist);
  }

  return (
    <>
      <Header coin={coin}></Header>
      <Banner handlecoinincriment={handlecoinincriment}></Banner>
      <Players deleteandupdate={deleteandupdate} s_players={s_players} players={players} handles_players={handles_players}></Players>
      <Footer></Footer>
      <ToastContainer position="top-left"/>
    </>
  )
}

export default App
