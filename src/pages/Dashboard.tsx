import React from "react";
import { Box } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import DashboardCard from "../components/DashboardCard";
import FavoriteIcon from "@mui/icons-material/Favorite";
import VideogameAssetIcon from "@mui/icons-material/VideogameAsset";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import PieChartCard from "../components/PieChartCard";
import LineChartCard from "../components/LineChartCard";
import RecentOrdersCard from "../components/RecentOrdersCard";
import TopSellingProductsCard from "../components/TopSellingProductsCard";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [startDate, setStartDate] = React.useState<Dayjs | null>(
    dayjs("2025-09-10")
  );
  const [endDate, setEndDate] = React.useState<Dayjs | null>(
    dayjs("2025-09-12")
  );

  return (
    <Layout>
      <div className="flex justify-between items-center">
        <h2 className="text-[#030229] text-[24px] font-nunito font-bold">
          Dashboard
        </h2>

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <Box className="flex gap-[15px] items-center">
            <DatePicker
              value={startDate}
              onChange={(newValue) => setStartDate(newValue)}
              slots={{ openPickerIcon: KeyboardArrowDownIcon }}
              slotProps={{
                textField: {
                  size: "small",
                  sx: {
                    width: 150,
                    height: 40,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "5px",
                      paddingRight: "0px",
                    },
                    "& .MuiInputBase-input": {
                      fontFamily: "Nunito, sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      lineHeight: "20px",
                      color: "#030229",
                      padding: "8px 10px",
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: "18px",
                      marginRight: "4px",
                    },
                  },
                },
              }}
            />

            <DatePicker
              value={endDate}
              onChange={(newValue) => setEndDate(newValue)}
              slots={{ openPickerIcon: KeyboardArrowDownIcon }}
              slotProps={{
                textField: {
                  size: "small",
                  sx: {
                    width: 150,
                    height: 40,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "5px",
                      paddingRight: "0px",
                    },
                    "& .MuiInputBase-input": {
                      fontFamily: "Nunito, sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      lineHeight: "20px",
                      color: "#030229",
                      padding: "8px 10px",
                    },
                    "& .MuiSvgIcon-root": {
                      fontSize: "18px",
                      marginRight: "4px",
                    },
                  },
                },
              }}
            />
          </Box>
        </LocalizationProvider>
      </div>

      <div className="mt-[28px] flex gap-6 justify-between items-center">
        {[
          {
            icon: <FavoriteIcon />,
            count: "178+",
            label: "Save Products",
            baseColor: "#5B93FF",
          },
          {
            icon: <VideogameAssetIcon />,
            count: "20+",
            label: "Stock Products",
            baseColor: "#FFC327",
          },
          {
            icon: <ShoppingBagIcon />,
            count: "190+",
            label: "Sales Products",
            baseColor: "#FF8F6B",
          },
          {
            icon: <BusinessCenterIcon />,
            count: "12+",
            label: "Job Application",
            baseColor: "#605BFF",
          },
        ].map((item, idx) => (
          <DashboardCard
            key={idx}
            icon={item.icon}
            count={item.count}
            label={item.label}
            baseColor={item.baseColor}
          />
        ))}
      </div>

      <div className="mt-[28px] flex gap-[30px]">
        <div className="flex-[2.5]">
          <LineChartCard />
        </div>
        <div className="flex-[1.5]">
          <PieChartCard />
        </div>
      </div>

      <div className="mt-[28px] flex gap-[30px]">
        <div className="flex-[2.5]">
          <RecentOrdersCard />
        </div>
        <div className="flex-[1.5]">
          <TopSellingProductsCard />
        </div>
      </div>
    </Layout>
  );
}
