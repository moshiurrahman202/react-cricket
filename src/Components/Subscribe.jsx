import bg_shadow from "../assets/bg-shadow.png"

const Subscribe = () => {
    return (
        <div className="shadow-xl/10 w-full absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white shadow-lx rounded-2xl p-4">
            <div className=" relative">
                <div>
                    <img className="w-full h-50 rounded-2xl border" src={bg_shadow} alt="" srcset="" />
                </div>
                <div className="flex flex-col items-center gap-2.5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <h2 className="text-2xl">Subscribe to our Newsletter</h2>
            <p>Get the latest updates and news right in your inbox</p>
            <div >
                <input className="text-xs px-3 py-2 border border-gray-300 rounded-xl focus:outline-none" type="text" placeholder="Enter your email" />
                <button className="text-sm font-semibold ml-4 px-3 py-2 bg-yellow-400 rounded-xl">Subscribe</button>
            </div>
            </div>
            </div>
            
        </div>
    );
};

export default Subscribe;