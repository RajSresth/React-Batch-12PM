import {useState} from 'react'
import Dashboard from './Dashboard';
import Login from './Login';

const Layout = () => {
    const [isLogin, setIsLogin] = useState(false);

    const handleClick = () => setIsLogin(!isLogin);

  return (
    <div>
        {isLogin ? <Dashboard/>: <Login/>}
        <button onClick={handleClick}>
            {isLogin ? "Logout": "Login"}
        </button>
    </div>
  )
}

export default Layout;