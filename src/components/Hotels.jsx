import useFetch from '../useFetch'
import { useState } from 'react'

const Hotels = () => {

    const [message, setMessage] = useState("")

    const {loading, error, data} = useFetch(`https://hotel-api-server-hazel.vercel.app/hotels`)

    const deleteHandler = async (hotelId) => {

        const response = await fetch(`https://hotel-api-server-hazel.vercel.app/hotels/${hotelId}`, {
            method: "DELETE"
        })

        const data = await response.json()

        if(!response.ok){
            throw "Failed To Delete The Hotel"
        }

        if(data){
            setMessage("Hotel Deleted Successfully")
            window.location.reload()
        }
    }

    return (
        <>

        <h1>All Hotels</h1>
        {loading && <p>Loading...</p>}
        {error && <p>Error</p>}
        <ul>
            {data?.map((hotel) => {
                return (
                    <li key={hotel._id}>{hotel.name} <button onClick={() => deleteHandler(hotel._id)}>Delete</button></li>
                )
            })}
        </ul>

        <p>{message}</p>

        </>
    )
}

export default Hotels