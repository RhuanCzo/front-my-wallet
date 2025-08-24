import { BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import LoginPage from './pages/LoginPage'

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
