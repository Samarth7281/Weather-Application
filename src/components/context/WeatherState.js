import React, { useState } from 'react'
import WeatherContext from './weatherContext';
import axios from 'axios';
import { useEffect } from 'react'

const WeatherState = (props) => {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${props.location ? props.location : 'belgaum'}&appid=b1517bf61b52c31c8caabc75fcc6e2a3`
    const [data, setData] = useState(null);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(url);
                console.log(response)
                setData(response.data)

            } catch (error) {
                console.log(error)
                setData(null)
            }
        }
        fetchData();
    },[props.location])

    return (
        <WeatherContext.Provider value={{ data }}>
            {props.children}
        </WeatherContext.Provider>
    )
}

export default WeatherState
