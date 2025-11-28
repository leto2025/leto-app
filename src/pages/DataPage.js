import React, { useEffect, useState, useRef } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

import * as htmlToImage from "html-to-image";

// ----------- LETO NIGHTLIFE COLOR THEME -----------
const COLORS = [
  "#C9A94A", // soft gold
  "#A5987E", // muted cream-gold
  "#8C7B5E", // matte bronze
  "#EAE6DA", // off-white
  "#444444", // slate grey
  "#262626"  // deep charcoal
];

const GOLD = "#C9A94A";

function DataPage() {
  const [responses, setResponses] = useState([]);
  const chartRefs = useRef({});

  useEffect(() => {
    async function fetchData() {
      const snapshot = await getDocs(collection(db, "surveyResponses"));
      setResponses(snapshot.docs.map((doc) => doc.data()));
    }
    fetchData();
  }, []);

  // ------ COUNT RESPONSES ------
  const countField = (field) => {
    const counts = {};
    responses.forEach((entry) => {
      const v = entry[field];
      if (Array.isArray(v)) {
        v.forEach((x) => (counts[x] = (counts[x] || 0) + 1));
      } else if (v) {
        counts[v] = (counts[v] || 0) + 1;
      }
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  };

  // ------ EXPORT PNG ------
  const downloadChart = async (id) => {
    const node = chartRefs.current[id];
    if (!node) return;

    const dataUrl = await htmlToImage.toPng(node);
    const link = document.createElement("a");
    link.download = `${id}.png`;
    link.href = dataUrl;
    link.click();
  };

  // ------ EXPORT FULL REPORT ------
  const downloadPDF = () => window.print();

  // ------ DATA GROUPS ------
  const music = countField("musicGenres");
  const drinks = countField("beverageBrands");
  const apparel = countField("apparelBrands");
  const food = countField("foodBrands");
  const streaming = countField("streamingPlatforms");
  const carriers = countField("cellCarriers");
  const banks = countField("bankingChoice");
  const ticket = countField("ticketPrice");
  const events = countField("eventTypes");
  const activations = countField("activationInterest");
  const sponsors = countField("sponsorTables");
  const artists = countField("artistWishlist");
  const joinLeto = countField("joinLeto");
  const roles = countField("letoRole");

  // ------ AI DATA-DRIVEN INSIGHTS ------
  const insight = (label, arr) => {
    if (!arr.length) return `No data collected for ${label}.`;

    const total = arr.reduce((sum, i) => sum + i.value, 0);
    const top = arr[0];
    const pct = ((top.value / total) * 100).toFixed(1);

    return `${pct}% of students selected **${top.name}** as the leading choice for ${label}, making it the dominant preference in this category.`;
  };

  const insights = [
    insight("music preference", music),
    insight("artist demand", artists),
    insight("drink brand choice", drinks),
    insight("apparel preference", apparel),
    insight("event interest", events),
    insight("streaming platform usage", streaming)
  ];

  // ------ CHART COMPONENTS ------
  const SectionHeader = ({ title }) => (
    <h2
      style={{
        color: GOLD,
        marginTop: 40,
        borderBottom: `2px solid ${GOLD}`,
        paddingBottom: 6,
        fontSize: 26,
      }}
    >
      {title}
    </h2>
  );

  const BarSection = ({ title, data, id }) => (
    <div style={{ marginBottom: 50 }}>
      <h3 style={{ color: GOLD, marginBottom: 10 }}>{title}</h3>

      <div
        ref={(el) => (chartRefs.current[id] = el)}
        style={{
          background: "#262626",
          padding: 16,
          borderRadius: 12,
        }}
      >
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#EAE6DA" />
            <YAxis stroke="#EAE6DA" />
            <Tooltip />
            <Bar dataKey="value" fill="#C9A94A" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <button
        onClick={() => downloadChart(id)}
        style={buttonStyle}
      >
        Download Chart
      </button>
    </div>
  );

  const PieSection = ({ title, data, id }) => (
    <div style={{ marginBottom: 50, textAlign: "center" }}>
      <h3 style={{ color: GOLD, marginBottom: 10 }}>{title}</h3>

      <div
        ref={(el) => (chartRefs.current[id] = el)}
        style={{
          background: "#262626",
          padding: 16,
          borderRadius: 12,
          width: 380,
          margin: "auto",
        }}
      >
        <PieChart width={360} height={360}>
          <Pie
            data={data}
            outerRadius={140}
            label
            dataKey="value"
            nameKey="name"
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>

      <button
        onClick={() => downloadChart(id)}
        style={buttonStyle}
      >
        Download Chart
      </button>
    </div>
  );

  return (
    <div style={{ background: "#0F0F0F", color: "white", minHeight: "100vh", padding: 30 }}>
      <h1 style={{ textAlign: "center", color: GOLD, fontSize: 36, marginBottom: 30 }}>
        LETO Sponsor Analytics Dashboard
      </h1>

      {/* --------- AI INSIGHTS --------- */}
      <div
        style={{
          background: "#262626",
          padding: 25,
          borderRadius: 14,
          border: `1px solid ${GOLD}`,
          marginBottom: 40,
        }}
      >
        <h2 style={{ color: GOLD }}>📊 Key Data-Driven Insights</h2>

        {insights.map((i, idx) => (
          <p key={idx} style={{ lineHeight: "1.5", marginTop: 10 }}>
            {i}
          </p>
        ))}

        <button
          onClick={downloadPDF}
          style={{
            ...buttonStyle,
            marginTop: 20,
            width: "100%",
            background: GOLD,
            color: "black",
          }}
        >
          Download Full Sponsor Report (PDF)
        </button>
      </div>

      {/* --------- CHARTS --------- */}
      <SectionHeader title="Music & Culture" />
      <PieSection title="Music Genres" data={music} id="music" />
      <BarSection title="Most Requested Artists" data={artists} id="artists" />

      <SectionHeader title="Food & Beverage" />
      <PieSection title="Drink Brands" data={drinks} id="drinks" />
      <PieSection title="Food Brands" data={food} id="food" />

      <SectionHeader title="Fashion & Lifestyle" />
      <PieSection title="Apparel Brands" data={apparel} id="apparel" />

      <SectionHeader title="Tech & Media" />
      <PieSection title="Streaming Platforms" data={streaming} id="streaming" />
      <BarSection title="Phone Carriers" data={carriers} id="carriers" />
      <BarSection title="Banking Choices" data={banks} id="banks" />

      <SectionHeader title="Events & Activations" />
      <BarSection title="Event Types" data={events} id="events" />
      <BarSection title="Brand Activation Interest" data={activations} id="activations" />
      <BarSection title="Sponsor Tables" data={sponsors} id="sponsors" />

      <SectionHeader title="LETO Community" />
      <BarSection title="Join LETO" data={joinLeto} id="join" />
      <BarSection title="Role Interest" data={roles} id="roles" />
    </div>
  );
}

const buttonStyle = {
  marginTop: 10,
  background: "transparent",
  border: "1px solid #C9A94A",
  color: "#C9A94A",
  padding: "10px 18px",
  borderRadius: 8,
  cursor: "pointer",
  fontSize: 14,
};

export default DataPage;