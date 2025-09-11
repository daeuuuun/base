import React from "react";
import { ListItemButton, ListItemButtonProps } from "@mui/material";

type SidebarButtonProps = ListItemButtonProps & {
  to?: string;
};

const SidebarButton = React.forwardRef<HTMLDivElement, SidebarButtonProps>(
  function SidebarButton(props, ref) {
    return (
      <ListItemButton
        ref={ref}
        sx={{
          width: 80,
          display: "flex",
          justifyContent: "center",
          height: 48,
          "&:hover::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: 53,
            borderRadius: "0 5px 5px 0",
            opacity: 0.2,
            background:
              "linear-gradient(90deg, #ACA9FF 0%, rgba(172, 169, 255, 0.00) 91.25%)",
          },
        }}
        {...props}
      />
    );
  }
);

export default SidebarButton;
