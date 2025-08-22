import {useState, type ChangeEvent} from 'react'

type Theme = 'light' | 'dark' | 'system';

export function Lab8() {
  const [theme,setTheme] = useState<Theme>('system');
  const [agree,setAgree] = useState<boolean>(false);

  const onSelect = (e:ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value as Theme)
  }

  const onCheck = (e:ChangeEvent<HTMLInputElement>) => {
    setAgree(e.target.checked)
  }

  return (
    <div>
      <label>
        Theme {""}
        <select value={theme} onChange={onSelect}>
          <option value='system'>System</option>
          <option value='light'>Light</option>
          <option value='dark'>Dark</option>
        </select>
      </label>

      <label>
        <input type='checkbox' checked={agree} onChange={onCheck} />I agree
      </label>

      <p>
        Result theme = {theme}, agree = {agree ? 'true' : 'false'}
      </p>
    </div>
  )
}