import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function RevenueChart({ bookings }) {

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const revenue = new Array(12).fill(0);

  bookings.forEach((booking) => {

    if (!booking.created_at) return;

    const month = new Date(
      booking.created_at
    ).getMonth();

    revenue[month] += Number(
      booking.total_price ||
      booking.price ||
      0
    );

  });

  const data = {
    labels: months,

    datasets: [
      {
        label: "Revenue",

        data: revenue,

        borderColor: "#7c3aed",

        backgroundColor: "#7c3aed",

        tension: .4,

        fill: false,
      },
    ],
  };

  const options = {

    responsive: true,

    plugins: {

      legend: {
        display: false,
      },

    },

  };

  return (

    <div className="chart-card">

      <h2>
        Revenue Overview
      </h2>

      <Line
        data={data}
        options={options}
      />

    </div>

  );

}

export default RevenueChart;