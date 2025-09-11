import React, { useState } from "react";
import MiniDrawer from "../components/MiniDrawer";
import { TextField, Box } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { Dayjs } from "dayjs";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

export default function Dashboard() {
  const [open, setOpen] = useState(false);

  const [startDate, setStartDate] = React.useState<Dayjs | null>(dayjs("2021-10-06"));
  const [endDate, setEndDate] = React.useState<Dayjs | null>(dayjs("2021-10-13"));


  return (
    <div className="flex bg-blue-500 w-[1920px] h-[1080px] transition-all duration-300">
      <MiniDrawer
        open={open}
        setOpen={setOpen}
        userName="Easin Arafat"
        accountType="Free account"
      />

      <main 
        className="bg-green-500 m-[30px] w-[1600px]" //임의의 넓이
        style={{ marginLeft: open ? "0px" : "60px" }}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-[#030229] text-[24px] font-nunito font-bold">
            Dashboard
          </h2>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Box className="flex gap-[15px] items-center">
              <DatePicker
                value={startDate}
                onChange={(newValue) => setStartDate(newValue)}
                slots={{
                  openPickerIcon: KeyboardArrowDownIcon,
                }}
                slotProps={{
                  textField: {
                    size: "small",
                    sx: {
                      width: 130,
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
                slots={{
                  openPickerIcon: KeyboardArrowDownIcon,
                }}
                slotProps={{
                  textField: {
                    size: "small",
                    sx: {
                      width: 130,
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
      </main>
    </div>
  );
}
