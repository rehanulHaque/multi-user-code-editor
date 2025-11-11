import { useEffect } from "react"
import { useApp } from "../../store"

export default function PreviewFrame() {
  const {doc, getData} = useApp()
  useEffect(() => {
    getData()
  }, [])
  return (
    <div className="w-full">
      <div>
        <iframe
        className="min-h-screen py-4"
          srcDoc={doc}
          title="output"
          sandbox="allow-scripts"
          width="100%"
          height="100%"
        />
      </div>
    </div>
  )
}
