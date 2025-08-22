import {useState,useEffect} from 'react'

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

type Status = {kind: "success"; data: Comment[]} | {kind: "idle"} | {kind: "loading"} | {kind: "error"; message: string}

export function Lab15() {
  const [status,setStatus] = useState<Status>({kind: 'idle'});

  useEffect(() => {
    const fetchComment = async() => {
      setStatus({kind:'loading'})
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=18")
        if (res.ok) {
          const data = await res.json() as Comment[]
          setStatus({kind: 'success',data})
        }
      } catch (err) {
        setStatus({kind:'error',message: err instanceof Error ? err.message : "Unknown error"})
      }
    }
    fetchComment()
  },[])

  if (status.kind === 'loading' || status.kind === 'idle') {
    return <p>Loading...</p>
  }

  if (status.kind === 'error') {
    return <p style={{color: 'red'}}>Error...</p>
  }

  return (
    <>
      <ul>
        {status.data.map((c) => (
          <li key={c.id}>
            {c.id}.{c.email}
          </li>
        ))}
      </ul>
    </>
  )
}

