import React, { useEffect, useState } from 'react'
import { createLink, listLinks, deleteLink } from '../services/api'
import LinkForm from '../components/LinkForm'
import LinksTable from '../components/LinksTable'

export default function Dashboard(){
  const [links, setLinks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetch = async () => {
    setLoading(true)
    try{
      const res = await listLinks()
      setLinks(res)
    }catch(e){ setError('Failed to load') }
    setLoading(false)
  }

  useEffect(()=>{ fetch() }, [])

  const handleCreate = async (payload) => {
    try{
      const res = await createLink(payload)
      setLinks(prev=>[res, ...prev])
      return { ok: true }
    }catch(err){
      const msg = err?.response?.data?.error || 'Create failed'
      return { ok: false, error: msg }
    }
  }

  const handleDelete = async (code) => {
    await deleteLink(code)
    setLinks(prev => prev.filter(l => l.code !== code))
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
      <LinkForm onCreate={handleCreate} />
      <div className="mt-6">
        <LinksTable links={links} loading={loading} onDelete={handleDelete} />
      </div>
    </div>
  )
}
