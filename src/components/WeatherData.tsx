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
  Clear: <WiDaySunny className="text-yellow-400 text-6xl drop-shadow-[0_0_10px_#facc15] " />,
  Clouds: <WiCloud className="text-gray-300 text-6xl drop-shadow-[0_0_6px_rgba(209,213,219,0.7)] " />,
  Rain: <WiRain className="text-blue-500 text-6xl drop-shadow-[0_0_6px_rgba(59,130,246,0.7)]" />,
  Snow: <WiSnow className="text-blue-200 text-6xl drop-shadow-[0_0_6px_rgba(191,219,254,0.7)]" />,
  Thunderstorm: <WiThunderstorm className="text-purple-600 text-6xl drop-shadow-[0_0_6px_rgba(147,51,234,0.7)]" />,
  Mist: <WiFog className="text-gray-400 text-6xl drop-shadow-[0_0_6px_rgba(156,163,175,0.7)]" />,
  Fog: <WiFog className="text-gray-400 text-6xl drop-shadow-[0_0_6px_rgba(156,163,175,0.7)]" />,
    }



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
    return <div className="w-2/4 mx-auto mt-8 cards  flex justify-center items-center">{<WeatherLoader/>}</div>;
  }

  if (!dataWeather) {
    return <div className="w-2/4 mx-auto mt-8  p-6 text-white cards flex justify-center items-center">داده‌ای یافت نشد.</div>;
  }

  const { name, weather, main } = dataWeather;

  return (
    <div className="w-2/4 mx-auto mt-8  p-6 cards">
      <h2 className="text-2xl font-bold mb-4 text-center title-color">{name}</h2>
      <div className="flex flex-col items-center gap-2">
        <div>{iconMap[weather?.[0].main] || <WiDaySunny className="text-6xl" />}</div>
        <p className="text-xl text-white ">
          <span >{Math.round(main.temp)} °C</span>
           <span className="mr-4">( کمترین {Math.round(main.temp_min)} °C</span> /
            <span className="mr-4">بیشترین {Math.round(main.temp_max)} °C )</span>
        </p>
        <p className="mt-2 text-white">{weather?.[0].description}</p>
      </div>
    </div>
  );
}