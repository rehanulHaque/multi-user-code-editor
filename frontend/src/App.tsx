import { useEffect } from "react";
import {Routes, Route} from 'react-router-dom'
import Home from "./pages/Home";
import Editor from "./pages/Editor";
import {useApp} from '../store/index'
// import toast from "react-hot-toast";

export default function App() {
  const {useSocket} = useApp()
  useEffect(() => {
    const newSocket = useSocket()
    return () => {
      newSocket.disconnect()
    }
  }, [])
  
  return (
    <main className="min-h-screen px-4">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/editor/:id" element={<Editor/>}/>
      </Routes>
    </main>
  )
}
