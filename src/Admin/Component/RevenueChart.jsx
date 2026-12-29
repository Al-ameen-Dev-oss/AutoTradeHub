
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

import "../Styles/RevenueChart.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

function RevenueChart({ bookings = [] }) {
  const months = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec",
  ];

  const revenue = new Array(12).fill(0);

  bookings.forEach((booking) => {
    if (!booking.created_at) return;

    const date = new Date(booking.created_at);

    if (Number.isNaN(date.getTime())) return;

    const month = date.getMonth();

    revenue[month] += Number(
      booking.total_price || booking.price || 0
    );
  });

  const isDark = document.documentElement.classList.contains("dark");

  const textColor = isDark ? "#cbd5e1" : "#64748b";
  const gridColor = isDark
    ? "rgba(148, 163, 184, 0.12)"
    : "rgba(148, 163, 184, 0.18)";

  const data = {
    labels: months,

    datasets: [
      {
        label: "Revenue",

        data: revenue,

        borderColor: "#3b82f6",
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;

          if (!chartArea) return "rgba(59, 130, 246, 0.12)";

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );

          gradient.addColorStop(0, "rgba(59, 130, 246, 0.25)");
          gradient.addColorStop(1, "rgba(59, 130, 246, 0.01)");

          return gradient;
        },

        borderWidth: 3,
        tension: 0.4,
        fill: true,

        pointRadius: 4,
        pointHoverRadius: 7,
        pointBackgroundColor: "#3b82f6",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    interaction: {
      intersect: false,
      mode: "index",
    },

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        backgroundColor: isDark ? "#0f172a" : "#111827",
        titleColor: "#ffffff",
        bodyColor: "#e2e8f0",
        padding: 13,
        cornerRadius: 9,
        displayColors: false,

        callbacks: {
          label: (context) =>
            `Revenue: $${Number(context.raw).toLocaleString()}`,
        },
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },

        ticks: {
          color: textColor,
          font: {
            size: 11,
          },
        },

        border: {
          display: false,
        },
      },

      y: {
        beginAtZero: true,

        grid: {
          color: gridColor,
          drawBorder: false,
        },

        ticks: {
          color: textColor,

          font: {
            size: 11,
          },

          callback: (value) =>
            "$" + Number(value).toLocaleString(),
        },

        border: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <span>FINANCIAL REPORT</span>
          <h2>Revenue Overview</h2>
          <p>Monthly booking revenue</p>
        </div>

        <div className="chart-legend">
          <span className="chart-legend-dot" />
          Revenue
        </div>
      </div>

      <div className="chart-container">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default RevenueChart;
