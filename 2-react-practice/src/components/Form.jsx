import { useState } from 'react'
import Button from './Button.jsx'
export default function Form({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  function submit(e) {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    onAdd({ title: title.trim(), description: description.trim() })
    setTitle('')
    setDescription('')
  }
  return <form className="form" onSubmit={submit}>
    <h2>Add a card</h2>
    <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Card title" />
    <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Card description" rows="3" />
    <Button>Add Card</Button>
  </form>
}