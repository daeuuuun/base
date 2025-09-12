import { Box } from "@mui/material";
import { ReactNode } from "react";

interface DashboardCardProps {
  icon: ReactNode;
  count: string;
  label: string;
  baseColor: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({
  icon,
  count,
  label,
  baseColor,
}) => {
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  return (
    <Box className="w-[500px] h-[116px] rounded-[10px] bg-white shadow flex items-center">
      <div
        className="ml-[28px] w-[60px] h-[60px] rounded-full flex items-center justify-center"
        style={{ backgroundColor: hexToRgba(baseColor, 0.1) }}
      >
        <div style={{ color: baseColor, fontSize: "28px", marginBottom: "4px" }}>{icon}</div>
      </div>

      <div className="ml-4 flex flex-col justify-center">
        <span className="font-[Nunito] font-extrabold text-[22px] leading-none text-[#030229]">
          {count}
        </span>
        <span className="font-[Nunito] font-normal text-[14px] text-gray-600">
          {label}
        </span>
      </div>
    </Box>
  );
};

export default DashboardCard;