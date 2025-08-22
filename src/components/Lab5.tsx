import {useState,type ChangeEvent} from 'react'

export function Lab5() {
  const [name,setName] = useState<string>('');
  const hdlChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
  }

  return(
    <div>
      <input value={name} onChange={hdlChange} />
      <p>Hello, {name.trim() || "Guest, please input your name"}</p>
    </div>
  )
}