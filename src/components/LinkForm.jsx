import React, { useState } from 'react'

export default function LinkForm({ onCreate }){
  const [url, setUrl] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const submit = async (e) =>{
    e.preventDefault()
    setLoading(true)
    const res = await onCreate({ url, code: code || undefined })
    setLoading(false)
    if(res.ok){
      setMessage({ type: 'success', text: 'Link created' })
      setUrl(''); setCode('')
    }else{
      setMessage({ type: 'error', text: res.error })
    }
  }

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 items-end">
        <div className="sm:col-span-2">
          <label className="text-sm">Long URL</label>
          <input value={url} onChange={e=>setUrl(e.target.value)} className="w-full border p-2 rounded" placeholder="https://example.com/..." required />
        </div>
        <div>
          <label className="text-sm">Custom code (optional)</label>
          <input value={code} onChange={e=>setCode(e.target.value)} className="w-full border p-2 rounded" placeholder="6-8 chars" />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        {message && <div className={message.type === 'error'? 'text-red-600':'text-green-600'}>{message.text}</div>}
        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">{loading? 'Saving...':'Create'}</button>
      </div>
    </form>
  )
}
