import React from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  Avatar,
  Button,
  Divider,
  IconButton,
} from "@mui/material";
import Layout from "../components/Layout";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { BarChart } from "@mui/x-charts/BarChart";
import { CircularProgress } from "@mui/material";

export default function CustomerListPage() {
  const customers = [
    { name: "John Deo", email: "johndoe2211@gmail.com", phone: "+33757005467", gender: "Male" },
    { name: "Shelby Goode", email: "shelbygoode481@gmail.com", phone: "+33757005467", gender: "Female" },
    { name: "Shelby Goode", email: "shelbygoode481@gmail.com", phone: "+33757005467", gender: "Female" },
    { name: "John Deo", email: "johndoe2211@gmail.com", phone: "+33757005467", gender: "Male" },
    { name: "Shelby Goode", email: "shelbygoode481@gmail.com", phone: "+33757005467", gender: "Female" },
    { name: "John Deo", email: "johndoe2211@gmail.com", phone: "+33757005467", gender: "Male" },
    { name: "Shelby Goode", email: "shelbygoode481@gmail.com", phone: "+33757005467", gender: "Female" },
    { name: "John Deo", email: "johndoe2211@gmail.com", phone: "+33757005467", gender: "Male" },
    { name: "Shelby Goode", email: "shelbygoode481@gmail.com", phone: "+33757005467", gender: "Female" },
    { name: "John Deo", email: "johndoe2211@gmail.com", phone: "+33757005467", gender: "Male" },
    { name: "Shelby Goode", email: "shelbygoode481@gmail.com", phone: "+33757005467", gender: "Female" },
    { name: "John Deo", email: "johndoe2211@gmail.com", phone: "+33757005467", gender: "Male" },
  ];

  return (
    <Layout>
      <div className="flex gap-6 h-full">
        <Paper sx={{ flex: 4, borderRadius: "10px", p: 3, display: "flex", flexDirection: "column" }}>
          <Box className="flex justify-between items-center mb-3">
            <Typography sx={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 18 }}>
              Customer List
            </Typography>
            <Button
              variant="contained"
              sx={{ borderRadius: "8px", backgroundColor: "#605BFF", textTransform: "none" }}
            >
              + Add Customer
            </Button>
          </Box>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone number</TableCell>
                <TableCell>Gender</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {customers.map((c, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <Box className="flex items-center gap-2">
                      <Avatar>{c.name[0]}</Avatar>
                      <span>{c.name}</span>
                    </Box>
                  </TableCell>
                  <TableCell>{c.email}</TableCell>
                  <TableCell>{c.phone}</TableCell>
                  <TableCell>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        c.gender === "Male" ? "bg-blue-50 text-blue-600" : "bg-red-50 text-red-500"
                      }`}
                    >
                      {c.gender}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>

        <Paper
          sx={{
            borderRadius: "10px",
            p: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            height: "100%",
          }}
        >
          <Avatar
            src="https://i.pravatar.cc/100?img=1"
            sx={{ width: 80, height: 80, mb: 2 }}
          />
          <Typography
            sx={{ fontFamily: "Nunito, sans-serif", fontWeight: 700, fontSize: 20 }}
          >
            John Deo
          </Typography>
          <Typography color="text.secondary" gutterBottom>
            UI/UX Designer
          </Typography>

          <Divider sx={{ my: 2, width: "100%" }} />

          <Box sx={{ width: "100%", mb: 2 }}>
            <Typography
              sx={{
                fontFamily: "Nunito, sans-serif",
                fontWeight: 600,
                fontSize: 14,
                mb: 1,
              }}
            >
              Contact Info
            </Typography>
            <Box className="flex items-center gap-2 mb-5">
              <EmailIcon fontSize="small" sx={{ color: "gray" }} />
              <Typography variant="body2" color="text.secondary">
                kajope5182@ummoh.com
              </Typography>
            </Box>
            <Box className="flex items-center gap-2 mb-5">
              <PhoneIcon fontSize="small" sx={{ color: "gray" }} />
              <Typography variant="body2" color="text.secondary">
                33757005467
              </Typography>
            </Box>
            <Box className="flex items-center gap-2">
              <LocationOnIcon fontSize="small" sx={{ color: "gray" }} />
              <Typography variant="body2" color="text.secondary">
                2239 Hog Camp Road, Schaumburg
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2, width: "100%" }} />

          <Box sx={{ width: "100%", mb: 2 }}>
            <Box className="flex justify-between items-center mb-3">
              <Typography
                sx={{ fontFamily: "Nunito, sans-serif", fontWeight: 600, fontSize: 14 }}
              >
                Performance
              </Typography>
              <IconButton size="small">
                <MoreVertIcon fontSize="small" />
              </IconButton>
            </Box>
              <BarChart
                xAxis={[
                  { scaleType: "band", data: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"] },
                ]}
                yAxis={[
                  {
                    disableLine: true,
                    disableTicks: true,
                    label: undefined,
                    tickLabelStyle: { display: "none" },
                  },
                ]}
                series={[
                  { data: [1.2, 2.3, 1.5, 2.0, 2.5, 3.0], color: "#FF8F6B" },
                ]}
                width={280}
                height={180}
                margin={{ left: -45, right: 0, top: 0, bottom: 0 }}
                sx={{
                  "& .MuiBarElement-root": {
                    rx: 6,
                    fillOpacity: 0.9,
                  },
                  "& .MuiChartsAxis-root": {
                    stroke: "transparent",
                  },
                  "& .MuiChartsAxis-directionY": {
                    display: "none",
                  },
                }}
              />
          </Box>

          <Box sx={{ display: "flex", gap: 2, mt: "auto" }}>
            <Paper
              sx={{
                flex: 1,
                p: 2,
                borderRadius: "8px",
                textAlign: "center",
                backgroundColor: "#FFF9F2",
              }}
            >
              <CircularProgress variant="determinate" value={70} size={60} sx={{ color: "#FF8F6B" }} />
              <Typography sx={{ fontWeight: 700, mt: 1 }}>70%</Typography>
            </Paper>
            <Paper
              sx={{
                flex: 1,
                p: 2,
                borderRadius: "8px",
                textAlign: "center",
                backgroundColor: "#F2F7FF",
              }}
            >
              <CircularProgress variant="determinate" value={60} size={60} sx={{ color: "#5B93FF" }} />
              <Typography sx={{ fontWeight: 700, mt: 1 }}>60%</Typography>
            </Paper>
          </Box>
        </Paper>
      </div>
    </Layout>
  );
}
