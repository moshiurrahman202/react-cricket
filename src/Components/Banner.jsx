import bg_shadow from "../assets/bg-shadow.png"
import banner_logo from "../assets/banner-main.png"


const Banner = ({handlecoinincriment}) => {
    return (
        <div className="relative max-w-6xl mx-auto mt-4">

                <img className="bg-blue-950 w-full rounded-xl" src={bg_shadow} alt="This is banner shadow" />

            <div className="flex flex-col items-center gap-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <img  src={banner_logo} alt="This is banner logo" />
                <h1 className=" text-2xl text-white">Assemble Your Ultimate Dream 11 Cricket Team</h1>
                <p className=" text-base text-amber-50">Beyond Boundaries Beyond Limits</p>
                <button onClick={handlecoinincriment} className=" text-sm font-semibold bg-yellow-200 p-2 border-2 border-amber-600 rounded-md">Claim Free Credit</button>

            </div>
            
        </div>
    );
};

export default Banner;