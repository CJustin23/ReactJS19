import React, { useState, useRef } from 'react'

export default function RenderCounter() {
  let [value, setValue] = useState("");
  let renderCount = useRef(0);
  let handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    renderCount.current+=1;
    setValue(e.target.value);
  }
  return (
    <div>
      <h1>Component Render Counter</h1>
      <label htmlFor="">Input : </label>
      <input
        type="text" value={value}
        onChange={handleChange}/>
      <br />
      <p>Component đã render: {renderCount.current} lần</p>
    </div>
  )
}
