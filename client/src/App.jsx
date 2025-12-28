import { useState } from "react";
import axios from "axios";

const App = () => {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState(null);
  const [error, setError] = useState(null);

  const handleShortenLink = async () => {
    if (!longUrl.trim()) {
      setError("Long URL is required");
      return;
    }

    try {
      const { data } = await axios.post("http://localhost:5000/shorten", {
        longUrl,
      });

      console.log("data", data);

      if (data?.success) {
        setShortUrl(data.data.longUrl);
        setError(null);
      } else {
        setError(data?.message || "Something went wrong");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  const handleShortenAnotherLink = () => {
    setLongUrl("");
    setShortUrl(null);
    setError(null);
  };

  const handleCopyShortUrl = () => {
    console.log("shortUrl", shortUrl);
    navigator.clipboard.writeText(shortUrl);
    alert("Short Url Copied to Clipboard");
  };

  const styles = {
    page: {
      display: "flex",
      height: "100vh",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      background: "#fff",
      padding: "30px",
      width: "360px",
      borderRadius: "10px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    },
    title: {
      textAlign: "center",
      marginBottom: "20px",
      color: "#333",
    },
    label: {
      fontSize: "14px",
      fontWeight: "600",
      color: "#555",
      marginBottom: "6px",
      display: "block",
    },
    input: {
      width: "100%",
      padding: "10px",
      borderRadius: "6px",
      border: "1px solid #ccc",
      marginBottom: "15px",
      fontSize: "14px",
    },
    inputDisabled: {
      backgroundColor: "#f5f5f5",
      color: "#555",
    },
    button: {
      width: "100%",
      padding: "10px",
      borderRadius: "6px",
      border: "none",
      backgroundColor: "#667eea",
      color: "#fff",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
      marginTop: "10px",
    },
    buttonSecondary: {
      backgroundColor: "#6c757d",
    },
    buttonRow: {
      display: "flex",
      gap: "10px",
      marginTop: "10px",
    },
    link: {
      display: "block",
      marginTop: "10px",
      textAlign: "center",
      color: "#667eea",
      textDecoration: "none",
      fontWeight: "600",
    },
    error: {
      color: "#d9534f",
      fontSize: "13px",
      marginBottom: "10px",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h3 style={styles.title}>🔗 URL Shortener</h3>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label}>
          Long URL <span style={{ color: "red" }}>*</span>
        </label>
        <input
          type="text"
          placeholder="Paste your long URL here"
          onChange={(e) => setLongUrl(e.target.value)}
          value={longUrl}
          style={styles.input}
        />

        {shortUrl && (
          <>
            <label style={styles.label}>Short Link</label>
            <input
              type="text"
              disabled
              value={shortUrl}
              style={{ ...styles.input, ...styles.inputDisabled }}
            />

            <div style={styles.buttonRow}>
              <button style={styles.button} onClick={handleCopyShortUrl}>
                Copy Link
              </button>
            </div>

            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.link}
            >
              Visit Link →
            </a>
          </>
        )}

        {!shortUrl && (
          <button style={styles.button} onClick={handleShortenLink}>
            Shorten Link
          </button>
        )}

        {shortUrl && (
          <button
            style={{ ...styles.button, ...styles.buttonSecondary }}
            onClick={handleShortenAnotherLink}
          >
            Shorten Another Link
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
