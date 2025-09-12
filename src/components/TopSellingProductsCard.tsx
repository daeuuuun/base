import React from "react";
import {
  Paper,
  Typography,
  Box,
  Divider,
  Rating,
} from "@mui/material";
import nike from '../assets/img/nike.png'
import iphone from '../assets/img/iphone.png';

const products = [
  {
    name: "NIKE Shoes Black Pattern",
    price: "$87",
    image: nike,
    rating: 4,
  },
  {
    name: "iPhone 12",
    price: "$987",
    image: iphone,
    rating: 5,
  },
  {
    name: "NIKE Shoes Black Pattern",
    price: "$87",
    image: nike,
    rating: 4,
  },
];

export default function TopSellingProductsCard() {
  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: "10px",
        padding: 2,
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography
        variant="subtitle1"
        sx={{
          fontFamily: "Nunito, sans-serif",
          fontWeight: "bold",
          color: "#374151",
          fontSize: "18px",
        }}
      >
        Top Selling Products
      </Typography>

      {products.map((product, idx) => (
        <Box key={idx}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              py: 2,
            }}
          >
            <Box
              component="img"
              src={product.image}
              alt={product.name}
              sx={{
                width: 60,
                height: 60,
                borderRadius: "8px",
                objectFit: "cover",
                backgroundColor: "#f3f4f6",
              }}
            />

            <Box sx={{ flex: 1 }}>
              <Typography
                sx={{
                  fontFamily: "Nunito, sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#030229",
                  mb: 0.5,
                }}
              >
                {product.name}
              </Typography>

              <Rating
                value={product.rating}
                readOnly
                size="small"
                sx={{ mb: 0.5 }}
              />

              <Typography
                sx={{
                  fontFamily: "Nunito, sans-serif",
                  fontWeight: 700,
                  color: "#030229",
                }}
              >
                {product.price}
              </Typography>
            </Box>
          </Box>

          {idx !== products.length - 1 && <Divider />}
        </Box>
      ))}
    </Paper>
  );
}
