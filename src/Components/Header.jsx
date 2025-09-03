import logo from "../assets/logo.png"
import { AiFillDollarCircle } from "react-icons/ai";

const Header = ({coin}) => {
    return (
        <div className="flex justify-between items-center max-w-6xl mx-auto mt-4">
            <img src={logo} alt="logo" />
            <div className="flex flex-row gap-4 items-center ">
                <span className="text-gray-400">Home</span>
                <span className="text-gray-400">Fixture</span>
                <span className="text-gray-400">Teams</span>
                <span className="text-gray-400">Schedules</span>
                <p className="flex flex-row gap-1 items-center text-2xl">{coin } Coin <samp className="text-orange-600 ">{ <AiFillDollarCircle />}</samp></p> 

            </div>
            
            
        </div>
    );
};

export default Header;