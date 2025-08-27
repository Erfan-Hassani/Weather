// "use client"

// import { useState } from "react";
// import WeatherData from "./WeatherData";

// export default function SearchBox () {
//     const [city , setCity] = useState("")
//     const [searchCity , setSearchCity] = useState("")

//     const handleCityName=()=>{

//          return   setSearchCity(city)

//     }
//     const handleEnterKey=(e:React.KeyboardEvent<HTMLInputElement>)=>{
//         if(e.key=="Enter"){
//           handleCityName
//         }
//     }
//   return (
//     <>
//     <div className="w-2/4 grid grid-cols-4 gap-4 mt-4 mx-auto">
//         <input className="bg-red-500 col-span-3" type="text" onChange={(e)=>{setCity(e.target.value)}}
//         onKeyDown={(e)=>handleEnterKey(e)}
//         placeholder="SEARCH CITY ..." value={city} />
//         <button className="col-span-1 bg-emerald-500" onClick={handleCityName}>SEARCH</button>
//       </div>
//        {searchCity&&<WeatherData city={city}/>}
//        </>
//   );
// }

"use client";

import { useState } from "react";
import WeatherData from "./WeatherData";

export default function SearchBox() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");

  const handleSearch = () => {
    if (!city.trim()) return;
    setSearchCity(city);
    setCity("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <>
      <div className="    mt-10 mx-auto w-2/4 md:grid md:grid-cols-4 md:gap-4">
        <input
          className="  input-glass md:col-span-3"
          type="text"
          placeholder="نام شهر ..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className=" w-full mt-4 block btn md:mt-0 md:inline md:col-span-1 " onClick={handleSearch}>
          جست و جو
        </button>
      </div>

      {searchCity && <WeatherData city={searchCity} />}
    </>
  );
}
