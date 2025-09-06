import { IoMdContact } from "react-icons/io";
import { IoIosFlag } from "react-icons/io";

const Player = ({player,handles_players}) => {
    const {name, img, price, type, country} = player
    return (
        <div className="p-2 m-2 border-gray-300 border rounded-xl space-y-3">
            <img className="rounded-xl" src={img} alt={`Photo of ${name}`} />
            <h3 className="flex items-center gap-2"><span className="text-gray-500"><IoMdContact /></span>  {name}</h3>
            <div className="flex items-center justify-between">
                <p className="flex items-center gap-2"><span className="text-gray-400"><IoIosFlag /></span>  {country}</p>
                <p>{type}</p>
            </div>
            <hr />
            <div className="flex items-center justify-between">
                <p>Price: {price} tk</p>
                <button onClick={() => handles_players(player)}  className="p-1 border border-gray-300 rounded-md">Choose Player</button>
            </div>
            
        </div>
    );
};

export default Player;
{/* <IoMdContact /> */}