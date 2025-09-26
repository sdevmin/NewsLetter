import { useState } from "react";

export default function App() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("http://localhost:5001/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        setStatus("ok");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      height: "100vh",             // full page height
      width: "100vw",              // full page width
      display: "flex",
      justifyContent: "center",    // center horizontally
      alignItems: "center",        // center vertically
      backgroundColor: "#ffffff",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{
        backgroundColor: "#fff",
        border: "2px solid #000",
        borderRadius: "12px",
        padding: "40px",
        textAlign: "center",
        width: "100%",
        maxWidth: "420px",
        boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
      }}>
        <h1 style={{ color: "#d00000", marginBottom: "10px" }}>
          Join Our Newsletter
        </h1>
        <p style={{ color: "#333", marginBottom: "20px" }}>
          Stay updated with the latest news and insights.
        </p>

        <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              flex: 1,
              padding: "12px",
              border: "1px solid #000",
              borderRadius: "8px",
              outline: "none",
              fontSize: "14px",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px 18px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: loading ? "#aaa" : "#d00000",
              color: "white",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "bold"
            }}
          >
            {loading ? "Sending..." : "Subscribe"}
          </button>
        </form>

        {status === "ok" && (
          <div style={{
            padding: "12px",
            borderRadius: "8px",
            backgroundColor: "#e6ffed",
            color: "#064e3b",
            fontWeight: "500",
          }}>
            🎉 Welcome email sent! Check your inbox.
          </div>
        )}
        {status === "error" && (
          <div style={{
            padding: "12px",
            borderRadius: "8px",
            backgroundColor: "#ffe6e6",
            color: "#7f1d1d",
            fontWeight: "500",
          }}>
            ❌ Something went wrong. Try again.
          </div>
        )}
      </div>
    </div>
  );
}
