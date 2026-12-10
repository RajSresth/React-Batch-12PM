import {useState, useMemo} from 'react'
import Child1 from './Child1';
import Child2 from './Child2';
import "./parent.css";

const Parent = () => {
    const [count, setCount] = useState(0);
    
    const memoizedValue = useMemo(() => {
            const obj = { fullname: "Chombu Singh"};
            return obj
    }, [])

    console.log("Parent Render");
  return (
    <div className='container'>
        <div className="counter">
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count+1)}>Add</button>
        </div>

        <div className='childs'>
            <Child1 obj={memoizedValue}/>
            <Child2/>
        </div>
    </div>
  )
}

export default Parent


/**
 * [count = 0]
 *    <Child1 obj={obj}/>      [obj = 01x1]
 * 
 * [count = 1]
 *   <Child1 obj={obj}/>      [obj = 02x2]
 * 
 * 
 * [count = 2]
 *   <Child1 obj={obj}/>      [obj = 03x3]
 *                              
 */