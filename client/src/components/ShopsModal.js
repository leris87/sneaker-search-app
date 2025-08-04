import React, { useState, useEffect } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
  List,
  ListItem,
  ListItemText,
  IconButton,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function ShopsModal({ open, onClose, onSave, initialShops = [] }) {
  const [shops, setShops] = useState(initialShops);
  const [newShop, setNewShop] = useState("");

  // Αυτό το useEffect θα συγχρονίζει το state του modal με το App.js
  useEffect(() => {
    setShops(initialShops);
  }, [initialShops, open]); // Τρέχει κάθε φορά που αλλάζει το initialShops ή ανοίγει το modal

  const handleAddShop = () => {
    if (newShop && !shops.includes(newShop)) {
      setShops([...shops, newShop]);
      setNewShop("");
    }
  };

  const handleRemoveShop = (shopToRemove) => {
    setShops(shops.filter((shop) => shop !== shopToRemove));
  };

  const handleSave = () => {
    onSave(shops);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Input Shops</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          Add or remove the websites you want to search. Please enter valid
          URLs.
        </DialogContentText>
        <List>
          {shops.map((shop, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <IconButton
                  edge="end"
                  aria-label="delete"
                  onClick={() => handleRemoveShop(shop)}
                >
                  <DeleteIcon />
                </IconButton>
              }
            >
              <ListItemText primary={shop} />
            </ListItem>
          ))}
        </List>
        <TextField
          autoFocus
          margin="dense"
          id="name"
          label="New Shop URL"
          type="url"
          fullWidth
          variant="standard"
          value={newShop}
          onChange={(e) => setNewShop(e.target.value)}
          onKeyPress={(ev) => {
            if (ev.key === "Enter") {
              handleAddShop();
              ev.preventDefault();
            }
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleAddShop}>Add Shop</Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ShopsModal;
