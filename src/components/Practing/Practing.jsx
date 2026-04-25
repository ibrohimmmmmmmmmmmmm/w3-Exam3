import React, { useEffect, useState } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";
import TodoCard from "./TodoCard";
import TodoDialog from "./TodoDialog";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

const BASE_URL = "http://37.27.29.18:8001/api/to-dos";

export default function Practicing() {
  const [todos, setTodos] = useState([]);
  const [open, setOpen] = useState(false);
  const [editTodo, setEditTodo] = useState(null);
  const [search, setSearch] = useState("");

  const getTodos = async () => {
    const res = await fetch(BASE_URL);
    const data = await res.json();
    setTodos(data.data);
  };

  useEffect(() => {
    getTodos();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`${BASE_URL}?id=${id}`, {
      method: "DELETE",
    });
    getTodos();
  };

  const filtered = todos?.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ width: "100%", maxWidth: "1100px", mx: "auto", mt: 6, color: "#fff" }}>
      
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography sx={{ fontSize: "26px" }}>Todos</Typography>

        <Button
          onClick={() => {
            setEditTodo(null);
            setOpen(true);
          }}
          sx={{ background: "#CAFF33", color: "#000" }}
        >
          Add New
        </Button>
      </Box>

      <TextField
        fullWidth
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          mb: 4,
          input: { color: "#fff" },
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "#333" },
          },
        }}
      />

      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        loop={filtered.length > 3}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          600: { slidesPerView: 2 },
          900: { slidesPerView: 3 },
        }}
      >
        {filtered.map((todo) => (
          <SwiperSlide key={todo.id}>
            <TodoCard
              todo={todo}
              onEdit={() => {
                setEditTodo(todo);
                setOpen(true);
              }}
              onDelete={() => handleDelete(todo.id)}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <TodoDialog
        open={open}
        setOpen={setOpen}
        editTodo={editTodo}
        refresh={getTodos}
      />
    </Box>
  );
}
