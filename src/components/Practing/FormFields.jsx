import React from "react";
import { TextField } from "@mui/material";

export default function FormFields({ name, setName, description, setDescription }) {
  return (
    <>
      <TextField
        fullWidth
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        sx={{ mt: 2 }}
      />

      <TextField
        fullWidth
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        sx={{ mt: 2 }}
      />
    </>
  );
}
