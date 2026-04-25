import React from "react";
import { Box, Button, Typography } from "@mui/material";

export default function ImageUpload({ files, setFiles }) {
  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Button
        variant="contained"
        component="label"
        sx={{
          background: "#CAFF33",
          color: "#000",
          fontWeight: 600,
          "&:hover": { background: "#b6ff00" },
        }}
      >
        Upload Images
        <input hidden type="file" multiple onChange={handleFileChange} />
      </Button>

      {files.length > 0 && (
        <Typography sx={{ mt: 2, fontSize: "13px", color: "#aaa" }}>
          {files.length} file(s) selected
        </Typography>
      )}

      <Box sx={{ display: "flex", gap: 1, mt: 2, flexWrap: "wrap" }}>
        {files.map((file, i) => (
          <Box
            key={i}
            component="img"
            src={URL.createObjectURL(file)}
            sx={{
              width: 60,
              height: 60,
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}
