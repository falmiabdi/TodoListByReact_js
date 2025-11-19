import React from "react";

const Hero = () => {
  return (
    <div className=" h-70 ">
      <div>
        <div className="flex  border-b">
          <p className="text-2xl text-bold px-8 text-start">App leadership</p>
        </div>
        <div className="flex mx-6 mt-4 justify-center items-center ">
          <div className="flex flex-col justify-center items-center ">
            <h1 className="text-3xl text-bold items-start text-left text-black
            ">Oromia</h1>
            <h3 className="mt-1 text-2xl text-left ">My Region</h3>
            <p className="text-sm tracking-wide px-2 text-left">
              Oromia Region where place you always vist
            </p>
          </div>
          <div>
            <img
              src="https://th.bing.com/th?id=OIF.%2f8o%2bI1kailWPVPcu1POqRA&w=315&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1"
              alt="laptop"
              className=" mr-10 rounded-md"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
