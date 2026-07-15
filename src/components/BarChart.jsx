import React, { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

const LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const VALUES = [42, 65, 30, 78, 52, 90];

const COLORS = [
  "#6366F1",
  "#22C55E",
  "#F59E0B",
  "#EF4444",
  "#06B6D4",
  "#EC4899",
];

export default function BarChart() {
  const canvasRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    chartInstance.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: LABELS,
        datasets: [
          {
            label: "Monthly Sales ($k)",
            data: VALUES,
            backgroundColor: COLORS,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: "Monthly Sales Overview",
            font: { size: 18 },
          },
          legend: {
            display: true,
            position: "bottom",
          },
          tooltip: {
            enabled: true,
            callbacks: {
              label: (ctx) => `$${ctx.parsed.y}k`,
            },
          },
        },
        scales: {
          y: { beginAtZero: true },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <div style={{ position: "relative", height: "400px", width: "100%" }}>
      <canvas ref={canvasRef}></canvas>
    </div>
  );
}