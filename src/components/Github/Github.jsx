import React, { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = React.useState([])
    // useEffect(() => {
    // fetch('https://api.github.com/users/muhammadhilal494')        .then(response => response.json())
    //     .then(data => {
    //         console.log(data)
    //         setData(data)
    //     })
    // }, [])

  return (
    <div className=' bg-light p-3 m-3 border rounded'
    >Github followers: {data.followers}
    <img
    className='text-center'
    src={data.avatar_url}
    alt='Git picture'
    width={300}
    />
     </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/muhammadhilal494')        
    return response.json()
}