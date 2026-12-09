import { useEffect } from 'react';
import socket from "../services/socket";

function DashBoard() {

    useEffect(() => {

        // Connect to backend
        socket.on("connect", () => {
            console.log("Connected to socket:", socket.id);
        });

        // Check connection error
        socket.on("connect_error", (err) => {
            console.log("Connection Error:", err.message);
        });

        // Cleanup when component closes
        return () => {
            socket.off("connect");
            socket.off("connect_error");
        };

    }, []);

    return (
        <div>
            <h1>Student Dashboard</h1>
            <p>Welcome to Student Management System!</p>
            <p>Check the browser console for Socket.IO.</p>
        </div>
    );
}

export default DashBoard;