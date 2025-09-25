import React, { useState, useMemo } from "react";
import ApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import clsx from "clsx";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

const PRODUCTS = ["All", "Customs", "Gatepass", "Depo", "Trucking"];
const PERIODS = ["30d", "90d", "YTD"];

const Demo1LightSidebarContent = () => {
  const [product, setProduct] = useState("All");
  const [period, setPeriod] = useState("30d");

  const data = useMemo(() => ({
    kpi: {
      customs: { docs: 932, duties: 4.2e9, lead: 2.4 },
      gatepass: { total: 1280, dwell: 6.5 },
      depo: { moves: 2840, occupancy: 78 },
      trucking: { vendors: 42, ontime: 92 },
    },
    trend: {
      categories: ["Jan", "Feb", "Mar", "Apr", "Mei"],
      customs: [90, 110, 120, 95, 140],
      gatepass: [200, 250, 230, 280, 310],
      depo: [400, 420, 410, 500, 520],
      trucking: [60, 75, 70, 65, 80],
    },
    alerts: [
      { id: "A-01", type: "Customs", msg: "Mismatch dokumen", severity: "High" },
      { id: "A-02", type: "Gatepass", msg: "Delay >12h", severity: "Medium" },
      { id: "A-03", type: "Depo", msg: "Overcapacity 95%", severity: "High" },
      { id: "A-04", type: "Trucking", msg: "SLA drop vendor X", severity: "Low" },
    ],
  }), [product, period]);

  const trendSeries = [
    { name: "Customs", data: data.trend.customs },
    { name: "Gatepass", data: data.trend.gatepass },
    { name: "Depo", data: data.trend.depo },
    { name: "Trucking", data: data.trend.trucking },
  ];

  const trendOptions: ApexOptions = {
    chart: { type: "area", height: 280, toolbar: { show: false } },
    stroke: { curve: "smooth", width: 3 },
    xaxis: { categories: data.trend.categories },
    legend: { position: "top" },
    fill: {
      type: "gradient",
      gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0, stops: [0, 90, 100] },
    },
    tooltip: { theme: "dark" },
  };

  return (
    <div className="grid gap-6">

      {/* Header + Filters */}


      {/* KPI Row */}
      <div className="grid md:grid-cols-4 gap-4">
        <KpiCard title="Documents" value={data.kpi.customs.docs} sub="Total Dokumen" color="blue" />
        <KpiCard title="Gatepass" value={data.kpi.gatepass.total} sub="Total Gatepass" color="purple" />
        <KpiCard title="Moves" value={data.kpi.depo.moves} sub="Total Moves" color="orange" />
        <KpiCard title="Vendors" value={data.kpi.trucking.vendors} sub="Total Vendor Truck" color="green" />
      </div>

      {/* Trend Chart */}
      <div className="card rounded-xl shadow-md bg-white">
        <div className="card-header border-b p-4">
          <h3 className="text-lg font-semibold text-gray-700">Transaksi Semua Produk</h3>
        </div>
        <div className="card-body p-4">
          <ApexChart options={trendOptions} series={trendSeries} type="area" height={280} />
        </div>
      </div>

      {/* Alerts */}
      <div className="card rounded-xl shadow-md bg-white">
        <div className="card-header border-b p-4">
          <h3 className="text-lg font-semibold text-gray-700">Alerts</h3>
        </div>
        <div className="card-body p-4 flex flex-col gap-3">
          {data.alerts.map((a) => (
            <div
              key={a.id}
              className={clsx(
                "p-4 rounded-lg border-l-4 transition",
                a.severity === "High" && "border-red-400 bg-red-50",
                a.severity === "Medium" && "border-yellow-400 bg-yellow-50",
                a.severity === "Low" && "border-green-400 bg-green-50"
              )}
            >
              <div className="font-semibold text-gray-800">{a.type}</div>
              <div className="text-gray-600 text-sm">{a.msg}</div>
              <div className="text-xs text-gray-500 mt-1">{a.severity} Severity</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

const KpiCard = ({ title, value, sub, color }: { title: string; value: number; sub: string; color: string }) => {
  const colorMap: Record<string, string> = {
    blue: "text-blue-600",
    purple: "text-purple-600",
    orange: "text-orange-500",
    green: "text-green-600",
  };

  return (
    <div className="p-5 rounded-xl shadow-md bg-white hover:shadow-lg transition">
      <div className={`text-sm font-medium uppercase ${colorMap[color]}`}>{title}</div>
      <div className="mt-1 text-2xl font-bold text-gray-800">{value.toLocaleString()}</div>
      <div className="text-xs text-gray-500 mt-1">{sub}</div>
    </div>
  );
};

export default Demo1LightSidebarContent;
