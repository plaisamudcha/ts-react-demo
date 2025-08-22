import axios from "axios";
import {useEffect,useState} from 'react'

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

async function getPost(page: number,limit: number): Promise<Post[]> {
  const res = await axios.get(`https://jsonplaceholder.typicode.com/posts`,{params: {_page: page,_limit:limit}})
  return res.data
}


export function Lab16 () {
  const [page,setPage] = useState<number>(1);
  const [posts,setPosts] = useState<Post[]>([]);
  const [loading,setLoading] = useState<boolean>(false);
  
  useEffect(() => {
    (async() => {
      setLoading(true)
      try {
        await getPost(page,5).then(setPosts)
      } catch (err) {
        if (err instanceof Error) {
          console.error(err.message)
        }
      } finally {
        setLoading(false)
      }
    })();
  },[page])

  return (
    <>
      <h3>Page (page {page})</h3>
      {loading ? (<p>Loading...</p>) : (<ul>
              {posts.map((item) => (
        <p key={item.id}>{item.body}</p>
      ))}
      </ul>)}
      <div>
        <button onClick={() => setPage((x) => Math.max(1,x-1))}>Prev</button>
        <button onClick={() => setPage((x) => x + 1)}>Next</button>
      </div>
    </>
  )
}