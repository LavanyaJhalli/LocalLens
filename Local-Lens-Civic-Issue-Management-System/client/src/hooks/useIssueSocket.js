import { useEffect } from "react";
import { io } from "socket.io-client";

const socketUrl = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

export function useIssueSocket({ onStatusUpdate, onNotification }) {
  useEffect(() => {
    const token = localStorage.getItem("localLensToken");
    const socket = io(socketUrl, {
      transports: ["websocket"],
      auth: {
        token
      }
    });

    if (onStatusUpdate) {
      socket.on("issue:status-updated", onStatusUpdate);
    }

    if (onNotification) {
      socket.on("issue:status-notification", onNotification);
    }

    return () => {
      socket.disconnect();
    };
  }, [onNotification, onStatusUpdate]);
}
