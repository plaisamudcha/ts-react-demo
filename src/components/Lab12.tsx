import { useRef } from "react";
import { CustomInput } from "./Lab12-1";

export function Lab12() {
  const textRef = useRef<HTMLTextAreaElement>(null);

  const onFocus = () => {
    if (textRef.current) {
      textRef.current.focus()
    }
  }
  
  return (
    <div>
      <CustomInput ref = {textRef} placeholder="Typehere..." className="textarea" />
      <button onClick={onFocus}>Focus</button>
    </div>
  )
}