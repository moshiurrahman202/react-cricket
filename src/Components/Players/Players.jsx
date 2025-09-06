
import Player from "./player";

const Players = ({players}) => {

    // console.log(players);
    // const checkarr = id => players.some(num => num.id === id)
    // if(!checkarr(50)){
    //     console.log("not this items");
        
    // }else{
    //     console.log("has this items");
        
    // }
    

    return (
        <div className="max-w-6xl mx-auto mt-4">
            <div className="flex justify-between items-center">
                <h3 className="text-2xl">Available Players</h3>
                <div className="rounded-xl">
                    <button className="bg-amber-200 p-4 rounded-l-xl text-sm">Available</button>
                    <button className="bg-white p-4 rounded-r-xl text-shadow-amber-300">Selected (0)</button>
                </div>
            </div>
           <div className="grid grid-cols-3 gap-4">
             {players.map(player => <Player key={player.id} player={player}></Player>)}
             
           </div>
            
        </div>
    );
};

export default Players;