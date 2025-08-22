import './App.css'
import { Button,Button2,Card } from './components/Demo'
import { Layout } from './components/Layout1'
import { List } from './components/Demo2'
import { Badge } from './components/Lab1'
import { Modal } from './components/Lab2'
import { useState } from 'react'
import { ToggleSwitch } from './components/Lab3'
import { NumericStepper } from './components/Lab4'
import { Lab5 } from './components/Lab5'
import { Lab6 } from './components/Lab6'
import { Lab7 } from './components/Lab7'
import { Lab8 } from './components/Lab8'
import { Lab09 } from './components/Lab9'
import { Lab10 } from './components/Lab10'
import Lab11 from './components/Lab11'
import { Lab12 } from './components/Lab12'
// import { Lab13 } from './components/Lab13'
import { Lab14 } from './components/Lab14'
import { Lab15 } from './components/Lab15'
import { Lab16 } from './components/Lab16'

function App() {
  const [modalOpen,setModalOpen] = useState<boolean>(false)
  return (
    <>
    <div>Home</div>
    <Button label='Click' onClick={() => alert('click')} />
    <Button2 label='Click2' onClick={() => alert('click2')} />
    <Layout>
    <Card title='Pai' description='hello typescript #01' />
    </Layout>
    <Modal isOpen = {modalOpen}>
      <div>
        <List 
        items={["apple", "banana", "orange"]}
        render={(item) => <span>{item.toUpperCase()}</span>}
        />
        <List
        items={[1, "two", 3] as (number | string)[]} // T = number | string
        render={(v) => <span>{typeof v === "number" ? v.toFixed(0) : v.toUpperCase()}</span>}
        />
        <List items={[] as number[]} render={(n) => <span>{n}</span>} />
       <Badge label='New' variant='success' rounded={false}/>

      </div>
    </Modal>
    <button onClick={() => setModalOpen((prv)=> !prv)}>Click!!!</button>
    <ToggleSwitch />
    <NumericStepper initial={0} min={-5} max={5} step={1}/>
    <Lab5 />
    <Lab6 />
    <Lab7 />
    <Lab8 />
    <Lab09 />
    <Lab10 />
    <Lab11 />
    <Lab12 />
    {/* <Lab13 /> */}
    <Lab14 />
    <Lab15 />
    <Lab16 />
    </>
  )
}

export default App
