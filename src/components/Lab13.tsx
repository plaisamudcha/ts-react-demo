import { useState,useEffect } from "react";


interface Post {userId: number; id: number; title: string; body:string;}

export function Lab13 () {
  const [post,setPost] = useState<Post[]>([])
  const fetchPost = async(): Promise<void> => {
    try {
       const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!res.ok) throw new Error("fail to fetch");
      const data = await res.json() as Post[]
      setPost(data)
    } catch (err) {
        if (err instanceof Error) {
        console.error("Error",err.message);
      }
    }
  }
  useEffect(() => {
    fetchPost()
  },[])
  return (
    <div>
      {post.map(p => (
        <div key={p.id}>
          <h2>{p.id}.{p.title}</h2>
          <p>{p.body}</p>
        </div>
      ))}
    </div>
  )
}

