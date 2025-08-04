import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Box,
  IconButton,
  Typography,
  Chip,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

// Placeholder for sizes.
const euSizes = Array.from({ length: 28 }, (_, i) => 35 + i * 0.5); // Sizes from 35 to 48.5
const usSizes = Array.from({ length: 28 }, (_, i) => 4 + i * 0.5); // Corresponding US sizes

function SearchModal({ open, onClose, onSearch }) {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sizeType, setSizeType] = useState("EU");
  const [showSizePicker, setShowSizePicker] = useState(false);
  const [genders, setGenders] = useState({
    Men: true,
    Women: true,
    Kids: false,
  });

  const handleSizeSelect = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleGenderChange = (event) => {
    setGenders({
      ...genders,
      [event.target.name]: event.target.checked,
    });
  };

  const handleSearch = () => {
    const selectedGenders = Object.keys(genders).filter((g) => genders[g]);
    onSearch({ brand, model, sizes: selectedSizes, genders: selectedGenders });
    onClose();
  };

  const currentSizes = sizeType === "EU" ? euSizes : usSizes;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Search for Shoes</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          id="brand"
          label="Brand"
          type="text"
          fullWidth
          variant="standard"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
        <TextField
          margin="dense"
          id="model"
          label="Model"
          type="text"
          fullWidth
          variant="standard"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />

        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1" gutterBottom>
            Category
          </Typography>
          <FormGroup row>
            <FormControlLabel
              control={
                <Checkbox
                  checked={genders.Men}
                  onChange={handleGenderChange}
                  name="Men"
                />
              }
              label="Men"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={genders.Women}
                  onChange={handleGenderChange}
                  name="Women"
                />
              }
              label="Women"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={genders.Kids}
                  onChange={handleGenderChange}
                  name="Kids"
                />
              }
              label="Kids"
            />
          </FormGroup>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
          <Typography variant="subtitle1" sx={{ mr: 1 }}>
            Size:
          </Typography>
          <IconButton onClick={() => setShowSizePicker(!showSizePicker)}>
            <AddCircleOutlineIcon />
          </IconButton>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", ml: 1 }}>
            {selectedSizes.map((size) => (
              <Chip
                key={size}
                label={size}
                onDelete={() => handleSizeSelect(size)}
              />
            ))}
          </Box>
        </Box>

        {showSizePicker && (
          <Box sx={{ mt: 2, p: 2, border: "1px solid grey", borderRadius: 1 }}>
            <Box sx={{ mb: 1 }}>
              <Button
                onClick={() => setSizeType("EU")}
                variant={sizeType === "EU" ? "contained" : "outlined"}
              >
                EU
              </Button>
              <Button
                onClick={() => setSizeType("US")}
                variant={sizeType === "US" ? "contained" : "outlined"}
                sx={{ ml: 1 }}
              >
                US
              </Button>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {currentSizes.map((size) => (
                <Chip
                  key={size}
                  label={size}
                  onClick={() => handleSizeSelect(size)}
                  color={selectedSizes.includes(size) ? "primary" : "default"}
                />
              ))}
            </Box>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSearch} variant="contained">
          Search
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default SearchModal;
