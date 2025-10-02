 import React from "react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets";
function About(){
    return(
        <div className=" min-h-screen pt-40">
            <section id="about" className="">
             <motion.h2
        initial={{ y: -100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-3d text-4xl font-bold mb-6 "
      >
        About Me
         </motion.h2>
         <div className="w-full grid grid-cols-2 md:grid-cols-2 gap-10">
           <motion.p
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{once:false,amount:0.2}}
          style={{ boxShadow: '0 0 10px #0ff, 0 0 10px #0ff, 0 0 10px #0ff' }}
        className="max-w-2xl px-20 text-center items-center justify-center border border-white/40 text-lg rounded-lg shadow-2xl text-white/80
          "
      >
        I’m a passionate full-stack developer with expertise in React, Node.js,
        and MongoDB. I love creating stunning, interactive web apps with smooth
        animations.
      </motion.p>
      <motion.p
      initial={{x:100,opacity:0}}
      whileInView={{x:0,opacity:1}}
      transition={{duration:1 }}
      viewport={{once:false,amount:0.2}}
      style={{boxShadow: '0 0 10px #0ff, 0 0 10px #0ff, 0 0 10px #0ff'}}
      className="max-w-2xl px-20 lg:mr-20 text-center items-center justify-center border rounded-lg border-white/40 text-lg text-gray-300   cursor-pointer"
      >
     Full-Stack Developer passionate about React, Node.js, and MongoDB. 
     I build stunning, interactive web apps with sleek animations and blazing-fast performance.
      </motion.p>
         </div>
         <div className="flex justify-center mt-6 ">
               <motion.img
      src={assets.madhan_img}
      initial={{x:-100,opacity:1}}
      whileInView={{x:0,opacity:1}}
      transition={{duration:1}}
      viewport={{once:false,amount:0.2}}
      style={{boxShadow:"0 0 10px #f00, 0 0 10px #f00, 0 0 30px #f00"}}
      className=" w-52 h-52 items-center justify-center border border-white/50 rounded-full  object-cover "
      />
         </div>
       
      <div className="grid grid-cols-2  px-8 py-12 items-center">
      <motion.p
      initial={{y:100,opacity:1}}
      whileInView={{y:0,opacity:1}}
      transition={{duration:1}}
      viewport={{once:false,amount:0.2}}
      style={{boxShadow: '0 0 10px #0ff, 0 0 10px #0ff, 0 0 10px #0ff'}}
      className="border mr-10 ml-10 px-6 py-6 border-gray-300 text-white  text-center justify-center rounded-lg">
      I am Madhan Raj, and I have completed my Bachelor of Computer Applications (BCA)
      degree at Don Bosco College, Yelagiri Hills.
      </motion.p>
       <motion.p
      initial={{x:100,opacity:1}}
      whileInView={{x:0,opacity:1}}
      transition={{duration:1}}
      viewport={{once:false,amount:0.2}}
      style={{boxShadow: '0 0 10px #0ff, 0 0 10px #0ff, 0 0 10px #0ff'}}
      className=" mr-20 border border-gray-200  text-white px-6 py-6  text-center justify-center rounded-lg">
      I am a Full-Stack Developer, certified by Fresh Kite.
      </motion.p>
         </div>
          </section>
        </div>
    )
}

export default About; 