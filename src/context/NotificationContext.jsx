import { createContext, useState } from "react";

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [message, setMessage] = useState("");

    const showNotification = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(""), 3000);
    };

    return (
        <NotificationContext.Provider value={{ message, showNotification }}>
            {children}
        </NotificationContext.Provider>
    );
};