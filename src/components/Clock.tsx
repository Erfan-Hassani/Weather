// "use client"
// interface IGeo  {
// current_tz_abbreviation: string
// current_tz_full_name: string
// date: string
// date_time: string
// date_time_txt: string
// date_time_unix: number
// date_time_wti: string
// date_time_ymd: string
// dst_end: string
// dst_exists: boolean
// dst_savings: number
// dst_start: string
// dst_tz_abbreviation: string
// dst_tz_full_name: string
// is_dst: false
// month: number
// standard_tz_abbreviation: string
// standard_tz_full_name: string
// time_12: string
// time_24: string
// timezone: string
// timezone_offset: number
// timezone_offset_with_dst: number
// week: number
// year: number
// year_abbr: string
// }
// import axios from "axios";
// import { useEffect, useState } from "react";
// import { Coord } from "./WeatherData";

// export default function Clock ( { lat, lon }: Coord) {
//     const [time , setTime]=useState({}as IGeo)
//     useEffect(
//          ()=>{
//         axios(`https://api.ipgeolocation.io/timezone?apiKey=7329a011e5274f649daddbcfaf72c836&lat=${lat}&long=${lon}`).then(response=>{
//         setTime(response.data)
        
//     })
//     }, []
//     )


//   return (
//     <div className="cards col-span-1"></div>
    
//   );
// }





"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { Coord } from "./WeatherData";

interface IGeo {
  date_time: string; // 2025-08-25 19:45
  time_24: string;   // 19:45:30
  timezone: string;
}

export default function Clock({ lat, lon }: Coord) {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    const fetchTime = async () => {
      try {
        const res = await axios(
          `https://api.ipgeolocation.io/timezone?apiKey=7329a011e5274f649daddbcfaf72c836&lat=${lat}&long=${lon}`
        );
        // رشته زمان رو به Date تبدیل کنیم
        const apiTime: IGeo = res.data;
        const [h, m, s] = apiTime.time_24.split(":").map(Number);
        const now = new Date();
        now.setHours(h, m, s || 0);
        setDate(now);
      } catch (err) {
        console.error("Error fetching time:", err);
      }
    };

    fetchTime();
    const interval = setInterval(() => {
      setDate((prev) => {
        if (!prev) return null;
        return new Date(prev.getTime() + 1000); // هر ثانیه جلو بره
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [lat, lon]);

  if (!date) {
    return (
      <div className="cards col-span-1 flex justify-center items-center">
        <p className="text-white">در حال بارگذاری...</p>
      </div>
    );
  }

  const seconds = date.getSeconds();
  const minutes = date.getMinutes();
  const hours = date.getHours();

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6 + seconds * 0.1;
  const hourDeg = hours * 30 + minutes * 0.5;

  return (
    // <div className="cards col-span-1 flex justify-center items-center">
    //   <div className="relative w-40 h-40 rounded-full border-4 border-sky-400 shadow-[0_0_20px_#38bdf8] bg-gray-900">
    //     {/* مرکز */}
    //     <div className="absolute w-3 h-3 bg-sky-400 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"></div>

    //     {/* عقربه ساعت */}
    //     <div
    //       className="absolute w-2 h-14 bg-white top-1/2 left-1/2 origin-bottom -translate-x-1/2 -translate-y-full rounded-md"
    //       style={{ transform: `rotate(${hourDeg}deg)` }}
    //     ></div>

    //     {/* عقربه دقیقه */}
    //     <div
    //       className="absolute w-1.5 h-20 bg-sky-300 top-1/2 left-1/2 origin-bottom -translate-x-1/2 -translate-y-full rounded-md"
    //       style={{ transform: `rotate(${minuteDeg}deg)` }}
    //     ></div>

    //     {/* عقربه ثانیه */}
    //     <div
    //       className="absolute w-1 h-24 bg-red-500 top-1/2 left-1/2 origin-bottom -translate-x-1/2 -translate-y-full rounded-md"
    //       style={{ transform: `rotate(${secondDeg}deg)` }}
    //     ></div>
    //   </div>
    // </div>
    <div className="cards !p-0 col-span-1 flex justify-center items-center aspect-square">
  <div className="relative  w-9/12 h-9/12 rounded-full border border-sky-400/40 shadow-[0_0_25px_#38bdf8aa] bg-white/10 backdrop-blur-md">

  {/* {[...Array(2)].map((_, i)=>{
        let deg= i*30;
      return(
        <div key={i} className="w-1 h-full bg-white origin-bottom  absolute top-0 left-1/2 -translate-1/2 "
        style={{transform : `rotate(${deg}deg) `}}></div>
      )
    })
  } */}

      {/* {[...Array(12)].map((_, i) => {
      const deg = i * 30; 
      return (
        <div
          key={i}
          className="absolute w-1 h-4 bg-white top-0 left-1/2 -translate-x-1/2"
          style={{ transform: `rotate(${deg}deg) translateY(5px)` }}
        ></div>
      );
    })} */}

    {/* تیک‌های ساعت */}
<div className="absolute inset-0 z-0">
  {[...Array(12)].map((_, i) => (
    <div
      key={i}
      className="absolute inset-0"
      style={{ transform: `rotate(${i * 30}deg)` }} // هر ساعت 30 درجه
    >
      {/* خود تیک در بالای رَپرِ چرخیده‌شده */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 top-1 
          ${i % 3 === 0 ? "w-px h-2/12 bg-sky-300" : "w-px h-1/12 bg-white/80"}`}
      />
    </div>
  ))}
</div>


    {/* مرکز */}
    <div className="absolute w-1 h-1 bg-sky-400 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 shadow-[0_0_10px_#38bdf8]"></div>

    {/* عقربه ساعت */}
    <div
      className="absolute border border-white/80 h-3/12 shadow-md top-1/2 left-1/2 origin-bottom -translate-x-1/2 -translate-y-full rounded-md"
      style={{ transform: `rotate(${hourDeg}deg)` }}
    ></div>

    {/* عقربه دقیقه */}
    <div
      className="absolute border border-sky-300/90 h-4/12  shadow-md top-1/2 left-1/2 origin-bottom -translate-x-1/2 -translate-y-full rounded-md"
      style={{ transform: `rotate(${minuteDeg}deg)` }}
    ></div>

    {/* عقربه ثانیه */}
    <div
      className="absolute border border-red-500/90 h-5/12  shadow-md top-1/2 left-1/2 origin-bottom -translate-x-1/2 -translate-y-full rounded-md"
      style={{ transform: `rotate(${secondDeg}deg)` }}
    ></div>
  </div>
</div>

  );
}
