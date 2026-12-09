import { useEffect } from "react"
import socket from "../services/socket"

function DashBoard () {
  useEffect(() => {
    const handleConnect = () => {
      console.log("Connected to server", socket.id)
    }
    const handleConnectError = (error) => {
      console.log("Connection error: ", error.message)
    }

    socket.on("connect", handleConnect)
    socket.on("connect_error", handleConnectError)

    return () => {
      socket.off("connect", handleConnect)
      socket.off("connect_error", handleConnectError)
    }
  }, [])

  return (
    <div>
      <h1>Student Dashboard</h1>
      <p>welcome to student management</p>
      <p>check the browser console for socket.io connection</p>
    </div>
  )
}

export default DashBoard