import footer_logo from "../assets/logo-footer.png"

const Footer = () => {
    return (
        <div className="w-full mx-auto  bg-[#121F5E]">
            <div className="max-w-6xl mx-auto space-y-10">
                <div className="w-full h-30"></div>
             <img className="mx-auto" src={footer_logo} alt="This is footer logo" />
             <div  className="flex gap-5 justify-between">
                <div>
                    <h2 className="text-white text-xl">About Us</h2>
                    <span className="text-sm text-gray-500">We are a passionate team <br />dedicated to providing the best <br />services to our customers.</span>
                </div>
                <div>
                    <h2 className="text-white text-xl">Quick Links</h2>
                    <ul className="list-inside list-disc text-sm text-gray-500">
                        <li>Home</li>
                        <li>Services</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <div>
                    <h2 className="text-white text-xl">Subscribe</h2>
                    <span className="text-sm text-gray-500"> Subscride to our newsletter for the <br />latest updates.</span>
                    <div>
                        <input className="bg-white text-sm py-2 pl-2 rounded-l-xl focus:outline-none" type="email" placeholder="Enter your email" />
                        <button className="text-sm font-semibold  py-2 px-2 bg-yellow-400 rounded-r-xl">Subscride</button>
                    </div>
                </div>
             </div>
             <hr className="text-gray-600" />
             <p className="text-center pb-8 text-sm text-gray-500">@2025 XYZ Company All Rights Reserved.</p>
            </div>
        </div>
    );
};

export default Footer;