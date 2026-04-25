import React, { useEffect, useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";
import FormFields from "./FormFields";
import ImageUpload from "./ImageUpload";
const BASE_URL = "http://37.27.29.18:8001/api/to-dos";
export default function TodoDialog({ open, setOpen, editTodo, refresh }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [files, setFiles] = useState([]);
  useEffect(() => {
    if (editTodo) {
      setName(editTodo.name);
      setDescription(editTodo.description);
      setFiles([]);
    } else {
      setName("");
      setDescription("");
      setFiles([]);
    }
  }, [editTodo]);
  const handleSubmit = async () => {
    if (!name || !description) return;
    if (editTodo) {
      await fetch(BASE_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editTodo.id,
          name,
          description,
        }),
      });
    } else {
      const formData = new FormData();
      formData.append("Name", name);
      formData.append("Description", description);
      files.forEach((file) => {
        formData.append("Images", file);
      });
      await fetch(BASE_URL, {
        method: "POST",
        body: formData,
      });
    }

    setOpen(false);
    refresh();
  };
  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
      <DialogTitle>
        {editTodo ? "Edit Todo" : "Add Todo"}
      </DialogTitle>

      <DialogContent>
        <FormFields
          name={name}
          setName={setName}
          description={description}
          setDescription={setDescription}
        />
        {!editTodo && (
          <ImageUpload files={files} setFiles={setFiles} />
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpen(false)}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          sx={{ background: "#CAFF33", color: "#000" }}
        >
          {editTodo ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
