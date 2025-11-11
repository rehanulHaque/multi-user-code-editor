import { useState, type FormEvent } from "react"
import { useApp } from "../../store"
import {toast} from 'react-hot-toast'
import { useNavigate } from "react-router-dom"

export default function Home() {
    const [username, setUsername] = useState('')
    const [roomId, setRoomId] = useState('')
    const {createRoom, userJoined} = useApp()
    const navigate = useNavigate()
    const handelSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const res = createRoom(username, roomId)
        if(res){
            toast.success('Room created successfully')
            userJoined()
            navigate(`/editor/${roomId}`)
            return
        }
        toast.error('Failed to create room')
    }
    
  return (
    <div className="min-h-screen flex justify-center items-center">
        <div className="border border-black/50 shadow-md p-4 rounded-md">
            <h1 className="font-bold text-xl py-2">Create Room</h1>
            <form onSubmit={handelSubmit} className="flex flex-col gap-2">
                <div className="flex flex-col ">
                    <label htmlFor="username">Username: </label>
                    <input type="text" id="username" className="px-4 py-2 border border-black rounded-md outline-none" onChange={(e) => setUsername(e.target.value)} value={username} placeholder="Enter username" />
                </div>
                <div className="flex flex-col ">
                    <label htmlFor="roomid">Room Id: </label>
                    <input type="text" id="roomid" className="px-4 py-2 border border-black rounded-md outline-none" onChange={(e) => setRoomId(e.target.value)} value={roomId} placeholder="Enter Room Id" />
                </div>
                <button className="py-2 bg-blue-600 hover:bg-blue-500 rounded-md">
                    Create
                </button>
            </form>
        </div>
    </div>
  )
}
