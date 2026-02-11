import React, { useEffect } from 'react'

export const Alert = ({alertName,closeAlertName}) => {
    useEffect(()=>{
       const timerId = setTimeout(closeAlertName,3000) 
       return ()=>{clearTimeout(timerId)}
    },[alertName])
  return (
    <div>
<div id="toast-container">
      <div className="toast">{alertName} добавлен в корзину</div>
    </div>

    </div>
  )
}
