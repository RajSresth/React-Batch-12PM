import React from 'react'

const CompD = ({count, handleAdd}) => {
    console.log("CompD");
  return (
    <div>
        <h5>Component-D</h5>
        <h5>count: {count}</h5>
        <button onClick={handleAdd}>Add</button>
    </div>
  )
}

export default React.memo(CompD)