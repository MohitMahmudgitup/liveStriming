import { useNavigate } from "react-router-dom"

function App() {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate('/agency/login')
  }

  return (
    <>
      <button onClick={handleNavigate}>Login</button>
    </>
  )
}

export default App
