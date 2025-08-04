import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

function TrackModal({ open, onClose, onTrack }) {
  const [productUrl, setProductUrl] = useState("");

  const handleTrack = () => {
    onTrack({ productUrl });
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Track Product</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          id="productUrl"
          label="Product URL"
          type="text"
          fullWidth
          variant="standard"
          value={productUrl}
          onChange={(e) => setProductUrl(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleTrack} variant="contained">
          Track
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TrackModal;
