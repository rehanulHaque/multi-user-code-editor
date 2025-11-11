import { useEffect, useRef } from 'react'
import TextEditor from '../components/TextEditor'
import PreviewFrame from '../components/PreviewFrame'
import { useApp } from '../../store'
import { useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Editor() {
  const params = useParams()
  const { message,  sendData, getData, html, css, javascript } = useApp()
  const sendTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  
  useEffect(() => {
    getData()
  }, [])
  
  useEffect(() => {
    // Clear existing timeout
    if (sendTimeoutRef.current) {
      clearTimeout(sendTimeoutRef.current)
    }
    
    // Set new timeout to send data after user stops typing for 500ms
    sendTimeoutRef.current = setTimeout(() => {
      sendData(params.id!)
    }, 500)
    
    return () => {
      if (sendTimeoutRef.current) {
        clearTimeout(sendTimeoutRef.current)
      }
    }
  }, [html, css, javascript, params.id, sendData])

  useEffect(() => {
    if (message) {
      toast.success(message)
    }
  }, [message])

  return (
    <div className='flex justify-between min-h-screen'>
      <TextEditor />
      <PreviewFrame />
    </div>
  )
}
