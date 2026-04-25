import React from "react";
import { Card, CardContent, CardActions, Typography, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";
export default function TodoCard({ todo, onEdit, onDelete }) {
  return (
    <Card
      sx={{
        background: "#1a1a1a",
        color: "#fff",
        borderRadius: "16px",
      }}
    >
      {todo.images?.length > 0 && (
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 2000 }}
          loop
        >
          {todo.images.map((img) => (
            <SwiperSlide key={img.id}>
              <img
                src={`http://37.27.29.18:8001/images/${img.imageName}`}
                alt=""
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderTopLeftRadius: "16px",
                  borderTopRightRadius: "16px",
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
      <CardContent>
        <Typography sx={{ fontWeight: 600 }}>
          {todo.name}
        </Typography>
        <Typography sx={{ fontSize: "13px", color: "#aaa" }}>
          {todo.description}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between" }}>
        <Button onClick={onEdit} sx={{ color: "#CAFF33" }}>
          Edit
        </Button>
        <Button onClick={onDelete} sx={{ color: "red" }}>
          Delete
        </Button>
      </CardActions>
    </Card>
  );
}
