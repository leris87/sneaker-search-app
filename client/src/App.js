import React, { useState, useEffect } from "react";
import {
  Button,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Container,
  Box,
  CircularProgress,
  Alert,
} from "@mui/material";
import ShopsModal from "./components/ShopsModal";
import SearchModal from "./components/SearchModal";
import TrackModal from "./components/TrackModal";
import ResultsDisplay from "./components/ResultsDisplay";
import "./App.css";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

function App() {
  const [shopsModalOpen, setShopsModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [shops, setShops] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedShops = localStorage.getItem("shops");
    if (savedShops) {
      setShops(JSON.parse(savedShops));
    }
  }, []);

  const handleSaveShops = (newShops) => {
    setShops(newShops);
    localStorage.setItem("shops", JSON.stringify(newShops));
  };

  const handleSearch = async (searchParams) => {
    setLoading(true);
    setError("");
    setSearchResults([]); // Καθαρίζουμε τα προηγούμενα αποτελέσματα

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...searchParams,
          urls: shops, // Προσθέτουμε τα urls των καταστημάτων στην κλήση
        }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      setSearchResults(data);
    } catch (err) {
      setError("Failed to fetch search results. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTrack = async ({ productUrl }) => {
    try {
      // In a real application, you would first fetch product details
      // from the URL to get an ID, name, price, etc.
      // For now, we'll just use a mock product object.
      const mockProduct = {
        id: `tracked-${Date.now()}`,
        url: productUrl,
        name: "A product to be tracked",
        price: "€100", // Initial price
      };

      const response = await fetch("/api/track/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ product: mockProduct }),
      });

      if (!response.ok) {
        throw new Error("Failed to add product to tracking.");
      }

      const result = await response.json();
      console.log(result.message); // e.g., "Product added to tracking."
    } catch (err) {
      setError("Failed to track product. Please try again.");
      console.error(err);
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 2,
            mb: 4,
          }}
        >
          <Button variant="contained" onClick={() => setShopsModalOpen(true)}>
            Input Shops
          </Button>

          {shops.length > 0 && (
            <>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => setSearchModalOpen(true)}
              >
                Search
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => setTrackModalOpen(true)}
              >
                Track
              </Button>
            </>
          )}
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress />
          </Box>
        ) : (
          <ResultsDisplay results={searchResults} />
        )}
      </Container>

      <ShopsModal
        open={shopsModalOpen}
        onClose={() => setShopsModalOpen(false)}
        onSave={handleSaveShops}
        initialShops={shops}
      />

      {shops.length > 0 && (
        <SearchModal
          open={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
          onSearch={handleSearch}
        />
      )}

      <TrackModal
        open={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
        onTrack={handleTrack}
      />
    </ThemeProvider>
  );
}

export default App;
