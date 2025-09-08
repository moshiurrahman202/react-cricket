import { MdDeleteOutline } from "react-icons/md";

const Selected = ({s_player, deleteandupdate}) => {
    // console.log(s_player);
    const {name, type, id, img} = s_player
    return (
        <div className="flex items-center justify-between p-2 m-2">
            <div className="flex items-center p4">
                <img className="w-20 rounded-xl " src={img} alt={`this is ${name}`} />
            
            <div className="m-2 text-sm">
                <h2>{name}</h2>
                <p>{type}</p>
            </div>
            </div>
            <button onClick={() => deleteandupdate(id)} className="text-red-500"><MdDeleteOutline /></button>
        </div>
    );
};

export default Selected;