import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getLink } from '../services/api'

export default function Stats(){
  const { code } = useParams()
 
  const [link, setLink] = useState(null)
  const [error, setError] = useState(null)

  useEffect(()=>{
    getLink(code).then(r=> setLink(r)).catch(()=> setError('Not found'))
  },[code])

  if(error) return <div className="p-4">{error}</div>
  if(!link) return <div className="p-4">Loading...</div>

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl mb-2">Stats for {link.code}</h2>
      <div><strong>Target:</strong> <a className="text-blue-600" href={link.url}>{link.url}</a></div>
      <div><strong>Clicks:</strong> {link.clicks}</div>
      <div><strong>Last clicked:</strong> {link.lastClickedAt? new Date(link.lastClickedAt).toLocaleString() : '-'}</div>
      <div><strong>Created:</strong> {new Date(link.createdAt).toLocaleString()}</div>
    </div>
  )
}
