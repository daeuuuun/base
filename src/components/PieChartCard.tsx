import React from "react";
import { Paper, Typography, Box, Stack } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";

export default function PieChartCard() {
  const pieData = [
    { id: 0, value: 50, label: "Sale", color: "#5B93FF" },
    { id: 1, value: 30, label: "Distribute", color: "#FFC327" },
    { id: 2, value: 20, label: "Return", color: "#FF6B6B" },
  ];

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
        alignItems: "center",
      }}
    >
      <Typography
        variant="subtitle1"
        sx={{
          fontFamily: "Nunito, sans-serif",
          fontWeight: "bold",
          color: "#374151",
          alignSelf: "flex-start",
          fontSize: "18px",
          mb: 2,
        }}
      >
        Analytics
      </Typography>

      <Box sx={{ position: "relative", width: "100%", height: 250 }}>
        <PieChart
          series={[
            {
              data: pieData,
              innerRadius: 80,
              outerRadius: 120,
              cornerRadius: 5,
              paddingAngle: 3,
            },
          ]}
          width={250}
          height={250}
        />

        <Box
          sx={{
            position: "absolute",
            top: "35%",
            left: "37%",
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Nunito, sans-serif",
              fontWeight: 800,
              fontSize: "28px",
              color: "#030229",
            }}
          >
            80%
          </Typography>
          <Typography
            sx={{
              fontFamily: "Nunito, sans-serif",
              fontSize: "14px",
              color: "#6B7280",
            }}
          >
            Transactions
          </Typography>
        </Box>
      </Box>

      <Stack
        direction="row"
        spacing={3}
        sx={{ mt: 2, justifyContent: "center" }}
      >
        {pieData.map((item) => (
          <Box key={item.id} sx={{ display: "flex", alignItems: "center"}}>
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: item.color,
                mr: 1,
              }}
            />
            <Typography
              sx={{ fontFamily: "Nunito, sans-serif", fontSize: "14px" }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}
