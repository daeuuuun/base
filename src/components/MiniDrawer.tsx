import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
} from "@mui/material";
import {
  Window as WindowIcon,
  InsertChart as InsertChartIcon,
  ConfirmationNumber as ConfirmationNumberIcon,
  Article as ArticleIcon,
  CalendarMonth as CalendarMonthIcon,
  DataThresholding as DataThresholdingIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import logo from "../assets/img/Subtract.png";

const menuItems = [
  { icon: WindowIcon, label: "Dashboard", path: "/" },
  { icon: InsertChartIcon, label: "Analytics", path: "/analytics" },
  { icon: ConfirmationNumberIcon, label: "Invoice", path: "/invoice" },
  { icon: ArticleIcon, label: "Schedule", path: "/schedule" },
  { icon: CalendarMonthIcon, label: "Calendar", path: "/calendar" },
  { icon: DataThresholdingIcon, label: "Messages", path: "/messages" },
  { icon: NotificationsIcon, label: "Notifications", path: "/notifications" },
  { icon: SettingsIcon, label: "Settings", path: "/settings" },
];

interface MiniDrawerProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  userName: string;
  accountType?: "Free account" | "Premium";
}

export default function MiniDrawer({
  open,
  setOpen,
  userName,
  accountType = "Free account",
}: MiniDrawerProps) {
  return (
    <div className="flex">
      <Drawer
        variant="permanent"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        sx={{
          width: open ? 218 : 80,
          transition: "width 0.3s",
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: open ? 218 : 80,
            transition: "width 0.3s",
            backgroundColor: "#fff",
            borderRadius: open ? "0px" : "10px",
            margin: open ? "0" : "30px",
            boxShadow: "none",
            height: open ? "100vh" : "95vh",
            display: "flex",
            flexDirection: "column",
            border: "none",
            overflow: "hidden",
          },
        }}
      >
        <div className="flex flex-col flex-1">
          <div
            className={`
              flex items-center transition-all duration-300 mt-[35px] mb-[35px]
              ${open ? "flex-row ml-4 justify-start gap-[15px]" : "flex-col justify-center"}
            `}
          >
            <img
              src={logo}
              alt="Base"
              className="w-[42px] h-auto transition-all duration-300 mb-[5px]"
            />
            <h1 className="font-nunito font-semibold text-[22px]">Base</h1>
          </div>

          <List className="flex flex-col gap-2">
            {menuItems.map(({ icon: Icon, label, path }, index) => (
              <ListItem key={index} disablePadding sx={{ display: "block" }}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `flex items-center w-full h-12 relative ${
                      isActive
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-gray-500"
                    }`
                  }
                >
                  <ListItemButton
                    sx={{
                      minHeight: 48,
                      justifyContent: open ? "initial" : "center",
                      px: 2.5,
                    }}
                  >
                    <Icon />
                    {open && (
                      <span className="font-nunito font-semibold text-[16px] ml-2">
                        {label}
                      </span>
                    )}
                  </ListItemButton>
                </NavLink>
              </ListItem>
            ))}
          </List>
        </div>

        <List className="flex flex-col gap-2 mb-4">
          <ListItem disablePadding sx={{ display: "block" }}>
            <ListItemButton
              sx={{
                minHeight: 48,
                justifyContent: open ? "initial" : "center",
                px: 2.5,
              }}
            >
              <div className="w-[45px] h-[43px] bg-pink-200 rounded-xl flex items-center justify-center">
                <PersonIcon className="text-gray-600" sx={{ fontSize: 28 }} />
              </div>

              {open && (
                <div className="ml-2 flex flex-col">
                  <span className="font-nunito font-semibold text-[12px] text-black">
                    {userName}
                  </span>
                  <span className="font-nunito text-[10px] text-black opacity-50">
                    {accountType}
                  </span>
                </div>
              )}

              {open && (
                <div className="ml-auto">
                  <LogoutIcon className="text-gray-400" />
                </div>
              )}
            </ListItemButton>
          </ListItem>

          {!open && (
            <ListItem disablePadding sx={{ display: "block" }}>
              <ListItemButton
                sx={{
                  minHeight: 48,
                  justifyContent: "center",
                  px: 2.5,
                }}
              >
                <LogoutIcon className="text-gray-400" />
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
    </div>
  );
}
