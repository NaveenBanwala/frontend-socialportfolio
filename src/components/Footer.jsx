import { FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => (
    <footer className="bg-gray-100 text-center py-4 mt-8 text-sm text-gray-500 font-bold">
    &copy; 2025 MyPortfolio <br />
    By Naveen Banwala <br />
    For Queries — <a href="mailto:nbanwala7@gmail.com" className="underline hover:text-blue-600">nbanwala7@gmail.com</a>
    
    {/* Social Icons */}
    <div className="flex justify-center gap-4 mt-3 text-xl">
        <a
        href="https://www.instagram.com/banwala.naveen" // Replace with your actual handle
        target="_blank"
        rel="noopener noreferrer"
        className="text-pink-600 hover:text-pink-800 transition"
        >
        <FaInstagram />
        </a>
        <a
        href="https://www.linkedin.com/in/naveen-banwala-463831298?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"  
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-700 hover:text-blue-900 transition"
        >
        <FaLinkedin />
        </a>
    </div>
    </footer>
);

export default Footer;
