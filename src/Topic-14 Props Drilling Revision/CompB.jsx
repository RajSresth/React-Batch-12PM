import React from 'react'
import CompC from './CompC'

const CompB = ({count, handleAdd}) => {
    console.log("CompB");
  return (
    <div>
        <h3>Component-B</h3>
        <CompC count={count} handleAdd={handleAdd}/>
    </div>
  )
}

export default React.memo(CompB)