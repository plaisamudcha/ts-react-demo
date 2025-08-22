import {useState} from 'react'

type NumericStepperProps = {
  min?: number;
  max?: number;
  step?: number;
  initial?: number;
}

export const NumericStepper = ({min,max,step=1,initial=0}:NumericStepperProps) => {
  const [value,setValue] =  useState<number>(initial as number)
  const dec = () => {
    if (typeof min === 'number' && typeof step === 'number')
      {setValue(value-step < min ? min : value - step)}
    else {
      const newVal = value - step;
      setValue(newVal)
    }
  }
  const inc = () => {
    if (typeof max === 'number' && typeof step === 'number')
      {
        setValue(value+step > max ? max : value + step)
      }
      else {
      const newVal = value + step;
      setValue(newVal)
    }
  }
  return (
    <div>
      <button onClick={dec}>-</button>
      <span>{value}</span>
      <button onClick={inc}>+</button>
    </div>
  )
}
