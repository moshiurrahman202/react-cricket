
import { useState } from "react";
import Player from "./player";
import Selected from "./Selected";

const Players = ({players, handles_players,s_players}) => {
    const [active, setActive] = useState("available")

    // "grid grid-cols-3 gap-4"
    // {s_players.map(s_player => <Selected key={s_player.id} s_player={s_player}></Selected>)}
    // {players.map(player => <Player handles_players={handles_players} key={player.id} player={player}></Player>)}

    return (
        <div className="max-w-6xl mx-auto mt-4">
            <div className="flex justify-between items-center">
                <h3 className="text-2xl transition-all duration-300 ease-in-out"> {active === "available"? "Available Players" : `Selected Player(${s_players.length}/6)`}</h3>
                <div className="rounded-xl">
                    <button className={`${active === "available"? "bg-amber-200" : "bg-amber-100"} p-4 rounded-l-xl text-sm `} onClick={() => setActive("available")}>Available</button>
                    <button className={`${active === "selected"? "bg-amber-200" : "bg-amber-100"} p-4 rounded-r-xl text-sm`} onClick={() => setActive("selected")}>Selected ({s_players.length})</button>
                </div>
            </div>
           <div className={active === "available"? "grid grid-cols-3 gap-4 transition-all duration-300 ease-in-out" : "flex flex-col transition-all duration-300 ease-in-out"}>
            {active === "selected" && s_players.map(s_player => <Selected key={s_player.id} s_player={s_player}></Selected>)}
             {active === "available" && players.map(player => <Player handles_players={handles_players} key={player.id} player={player}></Player>)}
             
           </div>
           {active === "selected" && <button className="text-sm bg-yellow-200 p-2 border-2 border-amber-600 rounded-md">Add More Player</button>}
            
        </div>
    );
};

export default Players;