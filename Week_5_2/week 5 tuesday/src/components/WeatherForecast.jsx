import { useState,useEffect } from "react";

function WeatherForecast (){
    const [weather,setWeather]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);

    useEffect(()=>{
        const fetchWeather = async() =>{
            try{
                setLoading(true);
                setError(null);

                const response= await fetch ("https://www.7timer.info/bin/api.pl?lon=113.17&lat=23.09&product=astro&output=json"); 
                
                if (!response.ok){
                     throw new Error(`Failed to fetch: ${response.status}`);
                }
                const today= await response.json();
                setWeather(today.current_weather);
            }catch (error){
                setError(error.message);
            }finally{
                setLoading(false);
            }
        };
        fetchWeather();
    }, []);

    if (loading) return <div> Loading...</div>
    if (error) return <div> Error:{error}</div>
    if (!weather) return <div> No data available</div>

    return(
        <div>
            <h2> Weather forecast for today</h2>
            <ul>
                {weathers.map((weather,index)=>(
                    <li key={index}>{weather.today}</li>
                ))}
            </ul>
        </div>
    );
}export default WeatherForecast;