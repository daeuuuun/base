import {
  ChartContainer,
  LinePlot,
  MarkPlot,
  ChartsXAxis,
  ChartsYAxis,
  ChartsTooltip,
} from "@mui/x-charts";

const lineData = [56, 31, 59, 33, 22, 42, 15, 43, 71, 60, 77];
const xLabels = ["10am","11am","12am","01am","02am","03am","04am","05am","06am","07am"];

export default function LineChartCard() {
  return (
    <div className="w-full bg-white rounded-[10px] shadow p-4">
      <h2 className="text-[#030229] text-[18px] font-nunito font-bold mb-1">
        Reports
      </h2>

      <div className="h-[337px] w-full">
        <ChartContainer
          width={1000}
          height={350}
          series={[
            {
              type: "line",
              data: lineData,
              label: "Sales",
              curve: "monotoneX",
              color: "url(#gradient)",
            },
          ]}
          xAxis={[{ scaleType: "point", data: xLabels }]}
          yAxis={[{ min: 0, max: 100, tickNumber: 6 }]}
          sx={{
            "& .MuiChartsAxis-tickLabel": {
              fontFamily: "Nunito, sans-serif",
              fontSize: 12,
              fontWeight: 400,
              fill: "rgba(3, 2, 41, 0.7)",
            },
          }}
        >
          <LinePlot />
          <MarkPlot />
          <ChartsXAxis />
          <ChartsYAxis />
          <ChartsTooltip />

          <defs>
            <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#5BC4FF" />
              <stop offset="100%" stopColor="#FF5BEF" />
            </linearGradient>
          </defs>
        </ChartContainer>
      </div>
    </div>
  );
}
