import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
  const { userid } = useParams()
  return (
    <div className=' bg-light p-3 m-3 border rounded'>
      User: {userid}
    </div>
  )
}

export default User