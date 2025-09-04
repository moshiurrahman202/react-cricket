import { IoMdContact } from "react-icons/io";
import { IoIosFlag } from "react-icons/io";

const Player = ({player}) => {
    const {name, img, price, type, country} = player
    return (
        <div className="p-2 m-2 border-gray-300 border rounded-xl">
            <img className="rounded-xl" src={img} alt={`Photo of ${name}`} />
            <h3 className="flex items-center">{<IoMdContact />}  {name}</h3>
            <div className="flex items-center justify-between">
                <p className="flex items-center">{<IoIosFlag />}  {country}</p>
                <p>{type}</p>
            </div>
            <hr />
            <div className="flex items-center justify-between">
                <p>Price: {price} tk</p>
                <button>Choose Player</button>
            </div>
            
        </div>
    );
};

export default Player;