import React from 'react'
import CompD from './CompD'

const CompC = ({count, handleAdd}) => {

    console.log("CompC");
  return (
    <div>
        <h4>Component-C</h4>
        <CompD count={count} handleAdd={handleAdd} />
    </div>
  )
}

export default React.memo(CompC)