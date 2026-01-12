// import React, { useState } from 'react'

// const Button = () => {
//     const [count, setCount] = useState(0)

//     const incrementhandler = () =>{
//         setCount(count + 1)
//     }
//   return (
//     <div>
//       <button onClick={incrementhandler}>{count}</button>
//     </div>
//   )
// }

// export default Button
import React from 'react'
import WithCount from './WithCount'

const Button = ({incrementhandler,count}) => {
    
  return (
    <div>
      <button onClick={incrementhandler}>{count}</button>
    </div>
  )
}

export default WithCount(Button)
