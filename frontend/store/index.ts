import { create } from 'zustand'
import { io, type Socket } from 'socket.io-client'

interface AppTypes {
    socket: Socket | null
    doc: string
    username: string
    message: string
    html: string,
    css: string,
    javascript: string,
    setHtml: (data: string) => void
    setCss: (data: string) => void
    setJavascript: (data: string) => void
    setDoc: (data: string) => void
    useSocket: () => Socket;
    createRoom: (username: string, roomId: string) => boolean
    sendData: (roomId: string) => void
    getData: () => void
    userJoined: () => void
}

export const useApp = create<AppTypes>((set, get) => ({
    socket: null,
    doc: "",
    message: "",
    username: "",
    html: "",
    css: "",
    javascript: "",
    setHtml: (data: string) => {
        set({ html: data })
    },
    setCss: (data: string) => {
        set({ css: data })
    },
    setJavascript: (data: string) => {
        set({ javascript: data })
    },
    setDoc: (data: string) => {
        set({ doc: data })
    },
    useSocket: () => {
        const socket = io("http://localhost:3000")
        set({ socket })
        return socket
    },
    createRoom: (username: string, roomId: string) => {
        const socket = get().socket
        socket?.emit('join_room', { username, roomId })
        return true
    },
    sendData: (roomId: string) => {
        const socket = get().socket
        socket?.emit("doc_html", { roomId, data: get().html })
        socket?.emit("doc_css", { roomId, data: get().css })
        socket?.emit("doc_javascript", { roomId, data: get().javascript })
    },
    getData: () => {
        const socket = get().socket
        // Remove old listeners to prevent duplicates
        socket?.off("new_doc")
        socket?.off("new_html")
        socket?.off("new_css")
        socket?.off("new_javascript")
        
        socket?.on("new_doc", (data) => {
            set({doc: data.data})
        })
        socket?.on("new_html", (data) => {
            set({html: data.data})
        })
        socket?.on("new_css", (data) => {
            set({css: data.data})
        })
        socket?.on("new_javascript", (data) => {
            set({javascript: data.data})
        })
    },
    userJoined: () => {
        const socket = get().socket
        socket?.on("user_joined", (data) => {
            set({ message: data.message })
        })
        return () => socket?.off("user_joined")
    }
}))