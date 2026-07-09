import React, { useState, useEffect, useRef } from 'react'
import './App.css'

export default function App() {
  const [name, setName] = useState('')

  return (
    <>
      <input value={name} type="text" onChange={e => setName(e.target.value)} />
      <div>My name is {name}</div>
    </>
  )
}