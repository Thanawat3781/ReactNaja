import './App.css'
import { BrowserRouter, Link, Route, Router, Routes } from 'react-router-dom';
import UserList from './pages/UserList';
import UserDetailPage from './pages/UserDetailPage';

function App() {

  return (
    <>
      <div>
      </div>

      <BrowserRouter>
      <nav className='navbar'>
      <div className='nav-container'>
        <Link to="/" className='nav-logo'>
        Hello World
        </Link>
        <ul className='nav-menu'>
          <li>
            <Link to="/user" className='nav-link'>
            User
            </Link>
          </li>
          <li>
            <Link to="/" className='nav-link'>
            About
            </Link>
          </li>
          <li>
            <Link to="/" className='nav-link'>
            Contact
            </Link>
          </li>
        </ul>
      </div>
      </nav>

      <Routes>
        <Route path='/user' element={<UserList/>}/>
        <Route path='/user/:id' element={<UserDetailPage/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
