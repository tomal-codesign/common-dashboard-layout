
import { RouterProvider } from 'react-router-dom'
import { routers } from "./routes/Routers";
import './App.scss'

function App() {

  return (
    <>
      <RouterProvider router={routers} />
    </>
  )
}

export default App
