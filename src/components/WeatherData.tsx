"use client";

import axios from "axios";
import { error } from "console";
import { JSX, useEffect, useState } from "react";
import {
  WiCloud,
  WiDaySunny,
  WiFog,
  WiRain,
  WiSnow,
  WiThunderstorm,
} from "react-icons/wi";
import WeatherLoader from "./WeatherLoader";
import Clock from "./Clock";

export interface Root {
  coord: Coord;
  weather: Weather[];
  base: string;
  main: Main;
  visibility: number;
  wind: Wind;
  clouds: Clouds;
  dt: number;
  sys: Sys;
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

export interface Coord {
  lon: number;
  lat: number;
}

export interface Weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface Main {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level: number;
  grnd_level: number;
}

export interface Wind {
  speed: number;
  deg: number;
}

export interface Clouds {
  all: number;
}

export interface Sys {
  type: number;
  id: number;
  country: string;
  sunrise: number;
  sunset: number;
}

const iconMap: Record<string, JSX.Element> = {
  Clear: (
    <WiDaySunny className="text-yellow-400 text-6xl drop-shadow-[0_0_10px_#facc15] " />
  ),
  Clouds: (
    <WiCloud className="text-gray-300 text-6xl drop-shadow-[0_0_6px_rgba(209,213,219,0.7)] " />
  ),
  Rain: (
    <WiRain className="text-blue-500 text-6xl drop-shadow-[0_0_6px_rgba(59,130,246,0.7)]" />
  ),
  Snow: (
    <WiSnow className="text-blue-200 text-6xl drop-shadow-[0_0_6px_rgba(191,219,254,0.7)]" />
  ),
  Thunderstorm: (
    <WiThunderstorm className="text-purple-600 text-6xl drop-shadow-[0_0_6px_rgba(147,51,234,0.7)]" />
  ),
  Mist: (
    <WiFog className="text-gray-400 text-6xl drop-shadow-[0_0_6px_rgba(156,163,175,0.7)]" />
  ),
  Fog: (
    <WiFog className="text-gray-400 text-6xl drop-shadow-[0_0_6px_rgba(156,163,175,0.7)]" />
  ),
};

// export default function WeatherData({ city }: { city: string }) {
//   const [dataWeather, setDataWeather] = useState({} as Root);
//   const fetchData = () => {
//     try {
//       axios(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=16adb6c806da876099357046b3c99e30&units=metric`
//       ).then((result) => {
//         setDataWeather(result.data);
//       });
//     } catch {
//       console.log("error");
//     }
//   };
//   useEffect(() => {
//     fetchData();
//   }, [city]);
//   console.log(dataWeather);

//   const { name, weather } = dataWeather;

//   return (
//     <ul className="w-2/4 mx-auto mt-8 h-60 bg-blue-400">
//       <li>
//         city : <span>{name}</span>
//       </li>
//       <li>main : {weather?.[0].main}</li>
//       <li>
//         min: {dataWeather?.main?.temp_min}°C temp : {dataWeather?.main?.temp}°C
//         max: {dataWeather?.main?.temp_max}°C
//       </li>
//       <li>description :{weather?.[0].description}</li>
//       <li>{iconMap[weather?.[0].main]}</li>
//     </ul>
//   );
// }

export default function WeatherData({ city }: { city: string }) {
  const [dataWeather, setDataWeather] = useState<Root | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) return;

    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await axios(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=16adb6c806da876099357046b3c99e30&units=metric&lang=fa`
        );
        setDataWeather(result.data);
      } catch (err) {
        console.error("Error fetching data:", err);
        setDataWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [city]);

  if (loading) {
    return (
      <div className="w-2/4 mx-auto mt-8 cards  flex justify-center items-center">
        {<WeatherLoader />}
      </div>
    );
  }

  if (!dataWeather) {
    return (
      <div className="w-2/4 mx-auto mt-8  p-6 text-white cards flex justify-center items-center">
        داده‌ای یافت نشد.
      </div>
    );
  }

  const { name, weather, main, coord } = dataWeather;

  return (
    <div className="w-2/4 mx-auto mt-8 md:grid md:grid-cols-4 md:gap-4">
      <Clock {...coord} />
      <div className=" mt-4 p-6 cards md:col-span-3 md:mt-0">
        <ul className=" text-white h-full w-full flex flex-col justify-between items-center md:flex md:flex-row md:justify-between md:items-center">
          <li className="flex-1 py-2 border-b border-b-white/50 w-full text-center md:h-full  md:border-l md:border-l-white/50 md:flex md:justify-center md:items-center md:px-2 md:border-b-0">
            <h2 className="text-2xl title-color md:text-xl ">{name}</h2>
          </li>

          <li className="flex-1 py-2  border-b border-b-white/50 w-full md:h-full  md:border-l md:border-l-white/50 flex  justify-center  items-center md:px-2 md:border-b-0">
            {iconMap[weather?.[0].main] || <WiDaySunny className="text-6xl" />}
          </li>
          <li className="flex-1 py-2  border-b border-b-white/50 w-full md:h-full  md:border-l md:border-l-white/50 flex flex-col justify-around items-center md:px-2 md:border-b-0">
            <h3 className="  text-xl mb-2">دما</h3>

            <p className="">{Math.round(main.temp)} °C </p>
            
          </li>
          <li className="flex-1 py-2 border-b border-b-white/50 w-full md:h-full  md:border-l md:border-l-white/50 flex flex-col justify-around items-center md:px-2 md:border-b-0">
            <h3 className="text-xl  text-center mb-2">بیشترین دما</h3>
            <p>{Math.round(main.temp_max)} °C</p>
          </li>
          <li className="flex-1 py-2 border-b border-b-white/50 w-full md:h-full  md:border-l md:border-l-white/50 flex flex-col justify-around items-center md:px-2 md:border-b-0">
            <h3 className="text-xl text-center mb-2">کمترین دما</h3>
            <p>{Math.round(main.temp_min)} °C </p>
          </li>
          <li className="flex-1 py-2 md:h-full flex flex-col justify-around items-center md:px-2 md:border-b-0">
            <h3 className="text-xl  mb-2">وضعیت</h3>
            <p className=" text-center text-white">
              {weather?.[0].description}
            </p>
          </li>
        </ul>
      </div>
    </div>
  );
}
