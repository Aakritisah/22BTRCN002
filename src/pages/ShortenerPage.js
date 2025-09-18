import React, { useState } from "react";
import { Container, TextField, Button, Grid, Typography } from "@mui/material";
import { generateShortCode } from "../utils/shortener";
import { logEvent } from "../utils/logger";

function ShortenerPage() {
  const [urls, setUrls] = useState([]);
  const [longUrl, setLongUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [customCode, setCustomCode] = useState("");

  const handleSubmit = () => {
    if (!longUrl.startsWith("http")) {
      alert("Enter a valid URL starting with http/https");
      return;
    }

    const shortCode = customCode || generateShortCode();
    const expiry = new Date();
    expiry.setMinutes(expiry.getMinutes() + (validity || 30));

    const newEntry = {
      longUrl,
      shortUrl: `https://short.ly/${shortCode}`,
      expiry: expiry.toISOString(),
      created: new Date().toISOString(),
      clicks: 0,
    };

    setUrls([...urls, newEntry]);
    localStorage.setItem("shortenedUrls", JSON.stringify([...urls, newEntry]));

    logEvent("URL_SHORTENED", { url: longUrl, shortCode });
    setLongUrl("");
    setValidity("");
    setCustomCode("");
  };

  return (
    <Container>
      <Typography variant="h5" gutterBottom>Shorten your URL</Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField fullWidth label="Enter Long URL" value={longUrl} onChange={(e) => setLongUrl(e.target.value)} />
        </Grid>
        <Grid item xs={6}>
          <TextField fullWidth label="Validity (minutes)" value={validity} onChange={(e) => setValidity(e.target.value)} />
        </Grid>
        <Grid item xs={6}>
          <TextField fullWidth label="Custom Shortcode (optional)" value={customCode} onChange={(e) => setCustomCode(e.target.value)} />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>Shorten</Button>
        </Grid>
      </Grid>

      <Typography variant="h6" style={{ marginTop: "20px" }}>Generated URLs:</Typography>
      {urls.map((url, index) => (
        <Typography key={index}>{url.shortUrl} → {url.longUrl} (Expires: {url.expiry})</Typography>
      ))}
    </Container>
  );
}

export default ShortenerPage;
