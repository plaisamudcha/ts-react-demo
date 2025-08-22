import {useRef} from 'react'

export function Lab09() {
  const boxRef = useRef<HTMLDivElement>(null);

  const scrollBottom = () => {
    if (boxRef.current) {
      boxRef.current.scrollTop = boxRef.current.scrollHeight - boxRef.current.clientHeight;  
      console.log(boxRef.current.scrollTop);
      console.log(boxRef.current.scrollHeight);
      console.log(boxRef.current.clientHeight)
    }
  };
  

  return (
    <div>
      <div ref={boxRef} style={{border: "1px solid #ccc",height:"100px",overflowY:'scroll'}}>
        {Array.from({length:20},(_,i) => (
          <p key={i}>item {i+1}</p>
          ))}
      </div>
      <button onClick={scrollBottom}>Scroll to Bottom</button>
    </div>
  )
}