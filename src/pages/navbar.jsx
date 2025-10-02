import { Link } from "react-scroll";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";

function Navbar(){
    const details = ["home","about","project","skills","contact",]
    return(
      <div className="  text-white">
      <nav className="fixed top-0 left-0 w-full z-50  h-16px shadow-lg ">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          
          <div className="relative w-20 h-20 rounded-full ">
            <div className="absolute inset-0 rounded-full p-[3px] "></div>
              <img src={assets.madhan_img} className="w-20 h-20 rounded-full flex  mr-10 object-cover relative z-10"/>
          </div>
          
          <ul className="flex space-x-8">
            {details.map((item, i) => (
              <motion.li key={i} className="cursor-pointer"
              initial={{y:100,opacity:1}}
              whileInView={{y:0,opacity:1}}
              transition={{duration:1}}
              style={{textShadow:`0 0 5px #fff
          0 0 10px #fff
          0 0 20px #fff
          0 0 40px #fff`}}
              
              >
                <Link
                  to={item}
                  smooth={true}
                  duration={500}
                  className="uppercase text-lg text-white hover:text-purple-400 transition-colors duration-300"
                >
                  {item}
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
    )
}

export default Navbar; 