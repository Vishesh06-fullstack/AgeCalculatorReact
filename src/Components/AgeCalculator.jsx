import React, { useState } from "react";

const AgeCalculator = () => {
  const [Birthdate, setBirthdate] = useState('');
  const [age, setAge] = useState(0);
   
  
  const AgeChange = () => {
    const today = new Date();
    const birthdate = new Date(Birthdate);

    let age = today.getFullYear() - birthdate.getFullYear();
    console.log("age " +age);
    const monthdiff = today.getMonth() - birthdate.getMonth();
    console.log('monthdiff ' +monthdiff);


    if(monthdiff < 0 || (monthdiff === 0 && today.getDate() < birthdate.getDate()))
    {
        age--;
    }
    setAge(age);

  }

  const resetCalculator = () => {
    setBirthdate('');
    setAge(0);
  }

  const changeBirth = (e) => {
    setBirthdate(e.target.value);
  }


  return (
    <div className="container mt-20 border-2 p-4 w-[75%] mx-auto">
      <h2 className="text-center text-black font-bold text-4xl mb-4">
        Age Calculator
      </h2>
      <p className="text-center text-gray-500 md:text-2xl text-xl  font-normal">
        The Age Calculator can determine the age or interval
      </p>
      

      <div className="grid md:grid-cols-2 grid-cols-1 w-full place-items-center ">
        {/* Left column */}
        <div className="inside-left-cont md:mt-24 mt-10 text-center">
          <h4 className="text-4xl text-black font-bold  ">Date of Birth </h4>
          <input
            type="date"
            className="date border-2 border-gray-500 p-3 mt-10 mb-4 rounded-xl"
            value={Birthdate} onChange={changeBirth}
          />
          <div className="btn-div flex space-x-4 ">
            <button className="text-2xl font-bold hover:bg-blue-600  text-white p-3  rounded-xl bg-blue-500" onClick={AgeChange}>
              Calculate Age
            </button>
            <button className="text-2xl font-bold  hover:bg-blue-600 text-white p-3 bg-blue-500 rounded-xl" onClick={resetCalculator}>
              Reset
            </button>
          </div>
        </div>

        {/* Right column */}
        <div className="left-mid-cont md:mt-24 mt-4 grid ">
          <div className="container-middle-fig">
            <h1 className="md:text-4xl text-2xl  mb-4  font-bold text-black">Your age is</h1>
          </div>
          <h1 className="text-violet-600 text-4xl font-bold text-center"> <span className="text-3xl">{age > 0 ? `${age} Years old` : ''}</span></h1>
        </div>
      </div>
    </div>
  );
};

export default AgeCalculator;
