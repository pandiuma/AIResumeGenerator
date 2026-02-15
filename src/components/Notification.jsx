export default function Notification({ message }) {
    if (!message) return null;

    return (
        <div style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: "#4CAF50",
            color: "#fff",
            padding: "12px 20px",
            borderRadius: "5px"
        }}>
            {message}
        </div>
    );
}