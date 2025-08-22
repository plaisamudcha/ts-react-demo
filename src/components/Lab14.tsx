import { useState,useEffect } from "react";


interface User {name:string; email:string}
async function fetchJson<T>(url:string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
  return await res.json() as T
}

export function Lab14 () {
  const [user,setUser] = useState<User[]>([])

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchJson<User[]>("https://jsonplaceholder.typicode.com/users")
        setUser(data)
      } catch (err) {
        if (err instanceof Error) {
          console.error(err.message)
        }
      }
    })
  },[])
  return (
    <div>
      {user.map((p,idx) => (
        <div key={idx}>
          <h2>{p.name}</h2>
        </div>
      ))}
    </div>
  )
}

