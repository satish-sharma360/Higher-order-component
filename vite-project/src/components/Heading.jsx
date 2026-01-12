// import React, { useState } from 'react'

// const Heading = () => {
//     const [count , setCount] = useState(0)

//     const incrementhandler = () =>{
//         setCount(count + 1)
//     }
//   return (
//     <div>
//       <h2 onMouseOver={incrementhandler}>this is Heading for Increment Count by Hover {count}</h2>

//     </div>
//   )
// }

// export default Heading
import React from 'react'
import WithCount from './WithCount'

const Heading = ({incrementhandler,count}) => {

  return (
    <div>
      <h2 onMouseOver={incrementhandler}>This is Heading for Increment Count by Hover {count}</h2>

    </div>
  )
}

export default WithCount(Heading)
