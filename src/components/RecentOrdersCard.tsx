import React from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Box
} from '@mui/material';

const orders = [
  {
    id: "#876364",
    product: "Camera Lens",
    price: "$178",
    totalOrder: 325,
    totalAmount: "$1,46,660",
    icon: "📷",
    bgColor: "rgba(255, 182, 193, 0.3)",
  },
  {
    id: "#876368",
    product: "Black Sleep Dress",
    price: "$14",
    totalOrder: 53,
    totalAmount: "$46,660",
    icon: "👗",
    bgColor: "rgba(211, 211, 211, 0.3)",
  },
  {
    id: "#876412",
    product: "Argan Oil",
    price: "$21",
    totalOrder: 78,
    totalAmount: "$3,46,676",
    icon: "🧴",
    bgColor: "rgba(255, 165, 0, 0.3)",
  },
  {
    id: "#876621",
    product: "EAU DE Parfum",
    price: "$32",
    totalOrder: 98,
    totalAmount: "$3,46,981",
    icon: "🧴",
    bgColor: "rgba(255, 255, 0, 0.3)",
  },
];

export default function RecentOrdersCard() {
  return (
    <Paper
      elevation={1}
      sx={{
        borderRadius: "10px",
        padding: 2,
        height: "400px",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontFamily: "Nunito, sans-serif",
          fontWeight: "bold",
          fontSize: "18px",
          color: "#030229",
        }}
      >
        Recent Orders
      </Typography>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {["Tracking no", "Product Name", "Price", "Total Order", "Total Amount"].map((head, idx) => (
                <TableCell
                  key={idx}
                  sx={{
                    fontFamily: "Nunito, sans-serif",
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#6B7280",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {head}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map((order, idx) => (
              <TableRow
                key={idx}
                hover
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell
                  sx={{ fontWeight: 500, color: "#030229", fontFamily: "Nunito, sans-serif" }}
                >
                  {order.id}
                </TableCell>

                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        backgroundColor: order.bgColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "20px",
                      }}
                    >
                      {order.icon}
                    </Box>
                    <Typography sx={{ fontFamily: "Nunito, sans-serif", color: "#030229" }}>
                      {order.product}
                    </Typography>
                  </Box>
                </TableCell>

                <TableCell sx={{ color: "#030229" }}>{order.price}</TableCell>

                <TableCell>
                  <Box
                    sx={{
                      px: 2,
                      py: 0.5,
                      borderRadius: "8px",
                      backgroundColor: "rgba(91, 147, 255, 0.1)",
                      color: "#5B93FF",
                      fontWeight: "bold",
                      fontFamily: "Nunito, sans-serif",
                      textAlign: "center",
                      display: "inline-block",
                    }}
                  >
                    {order.totalOrder}
                  </Box>
                </TableCell>

                <TableCell sx={{ color: "#030229" }}>
                  {order.totalAmount}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
