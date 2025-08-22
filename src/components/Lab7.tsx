import {useState, type MouseEvent} from 'react'

export function Lab7() {
  const [count,setCount] = useState<number>(0);

  const hdlClick = (e:MouseEvent<HTMLButtonElement>) => {
    const step = Number(e.currentTarget.dataset.number ?? 1)
    setCount(count + step)
  };

  return (
    <div>
      <button data-number='-1' onClick={hdlClick}>-1</button>
      <span style={{margin: '0 8px'}}>{count}</span>
      <button data-number='1' onClick={hdlClick}>+1</button>
    </div>
  )
}