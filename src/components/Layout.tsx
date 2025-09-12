import React, { useState } from "react";
import MiniDrawer from "../components/MiniDrawer";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [open, setOpen] = useState(false);

  const drawerWidth = open ? 218 : 80;
  const spacing = 30; // 메뉴와 메인 사이 간격
  const totalWidth = 1920;
  const mainWidth = totalWidth - drawerWidth - spacing;

  return (
    <div
      className="flex bg-[#FAFAFB] transition-all duration-300"
      style={{
        width: `${totalWidth}px`,
        height: `${1080}px`,
        overflow: "hidden",
      }}
    >
      {/* Drawer */}
      <MiniDrawer
        open={open}
        setOpen={setOpen}
        userName="Easin Arafat"
        accountType="Free account"
      />

      {/* Main */}
      <main
        className="p-[30px] transition-all duration-300"
        style={{
          width: `${mainWidth}px`,
          marginLeft: `${spacing}px`,
        }}
      >
        {children}
      </main>
    </div>
  );
}
