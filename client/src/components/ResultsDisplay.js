import React from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
} from "@mui/material";

// Mock data για να δούμε πώς θα φαίνεται
const mockResults = [
  {
    id: 1,
    name: "Nike Air Max 90",
    brand: "Nike",
    colorway: "White/Black-Cool Grey",
    price: "120€",
    originalPrice: "150€",
    sizes: ["42", "43", "44"],
    shop: "example-shop.com",
    imageUrl: "https://via.placeholder.com/300", // Placeholder image
    buyUrl: "#",
  },
  {
    id: 2,
    name: "Adidas Ultraboost 21",
    brand: "Adidas",
    colorway: "Core Black",
    price: "180€",
    sizes: ["42.5", "44", "45"],
    shop: "another-store.gr",
    imageUrl: "https://via.placeholder.com/300",
    buyUrl: "#",
  },
];

function ResultsDisplay({ results = mockResults, loading }) {
  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  if (results.length === 0) {
    return <Typography>No results found.</Typography>;
  }

  return (
    <Box sx={{ width: "100%", p: 2, mt: 4 }}>
      <Grid container spacing={2}>
        {results.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card>
              <CardMedia
                component="img"
                height="140"
                image={item.imageUrl}
                alt={item.name}
              />
              <CardContent>
                <Typography gutterBottom variant="h6" component="div">
                  {item.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.colorway}
                </Typography>
                <Typography variant="h5" sx={{ mt: 1 }}>
                  {item.price}
                  {item.originalPrice && (
                    <span
                      style={{
                        textDecoration: "line-through",
                        marginLeft: "10px",
                        color: "grey",
                      }}
                    >
                      {item.originalPrice}
                    </span>
                  )}
                </Typography>
                <Box
                  sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mt: 1 }}
                >
                  {item.sizes.map((size) => (
                    <Chip label={size} key={size} size="small" />
                  ))}
                </Box>
                <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                  Found at: {item.shop}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" href={item.buyUrl} target="_blank">
                  Buy
                </Button>
                <Button size="small">Track</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default ResultsDisplay;
