import React, { useState } from "react";
import confetti from "canvas-confetti";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

function SurveyForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    ageRange: "",
    musicGenres: [],
    beverageBrands: [],
    apparelBrands: [],
    foodBrands: [],
    streamingPlatforms: [],
    cellCarriers: "",
    bankingChoice: "",
    ticketPrice: "",
    eventTypes: [],
    activationInterest: [],
    sponsorTables: [],
    artistWishlist: [],
    joinLeto: "",
    letoRole: "",
    socialHandle: "",
    joinReason: "",
  });

  const ageRanges = ["17–20", "21–23", "24–26", "27+"];

  const musicGenres = [
    "Hip-Hop/Rap",
    "R&B",
    "Pop",
    "Afrobeats",
    "Latin",
    "EDM",
    "Rock",
  ];

  const drinkBrands = [
    "Coca-Cola",
    "Pepsi",
    "Prime",
    "Gatorade",
    "Sprite",
    "BODYARMOR",
  ];

  const apparelOptions = [
    "Nike",
    "Adidas",
    "New Balance",
    "Essentials",
    "H&M",
    "Zara",
    "Champion",
    "Uniqlo",
  ];

  const foodOptions = [
    "Chipotle",
    "Chick-fil-A",
    "McDonald's",
    "Domino's",
    "Panera Bread",
    "Wendy's",
    "Starbucks",
  ];

  const streamingOptions = [
    "Spotify",
    "Apple Music",
    "Netflix",
    "Hulu",
    "Amazon Prime Video",
    "YouTube",
  ];

  const cellOptions = ["T-Mobile", "Verizon", "AT&T", "Mint Mobile", "Visible"];

  const bankingOptions = [
    "Chase",
    "Capital One",
    "Bank of America",
    "Wells Fargo",
    "Cash App",
    "Apple Card",
  ];

  const ticketPrices = ["$0", "$10", "$15", "$20", "$25", "$30+"];

  const eventOptions = [
    "Major Concert",
    "Comedy Show",
    "Speaker Event",
    "Multi-Artist Festival",
    "After-Party Experience",
  ];

  const activationOptions = [
    "Free Samples",
    "Giveaways",
    "Photo Booth",
    "Brand Pop-Up Shop",
    "Meet & Greet",
    "Merch",
  ];

  const sponsorTableOptions = [
    "Fashion Brands",
    "Food Companies",
    "Beverage Companies",
    "Tech Brands",
    "Streaming Platforms",
    "Credit Card / Banking Tables",
    "Campus Services",
    "Fitness & Wellness",
    "Sneaker Brands",
    "Gaming & Esports",
  ];

  const artistOptions = [
    "41",
    "Ice Spice",
    "A Boogie",
    "Frank Ocean",
    "Ariana Grande",
    "Shawn Mendes",
  ];

  const toggleCheckbox = (field, value) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((v) => v !== value)
          : [...prev[field], value],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "surveyResponses"), form);

      confetti({
        particleCount: 200,
        spread: 80,
        origin: { y: 0.3 },
      });

      alert("Survey Submitted Successfully!");

      setForm({
        name: "",
        email: "",
        ageRange: "",
        musicGenres: [],
        beverageBrands: [],
        apparelBrands: [],
        foodBrands: [],
        streamingPlatforms: [],
        cellCarriers: "",
        bankingChoice: "",
        ticketPrice: "",
        eventTypes: [],
        activationInterest: [],
        sponsorTables: [],
        artistWishlist: [],
        joinLeto: "",
        letoRole: "",
        socialHandle: "",
        joinReason: "",
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Error submitting survey.");
    }
  };

  return (
    <div className="survey-card">
      <h2>LETO Student Entertainment Survey 🎶</h2>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <label>Email:</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <label>Age Range:</label>
        <select
          value={form.ageRange}
          onChange={(e) => setForm({ ...form, ageRange: e.target.value })}
          required
        >
          <option value="">Select Age</option>
          {ageRanges.map((age) => (
            <option key={age} value={age}>
              {age}
            </option>
          ))}
        </select>

        <label>Favorite Music Genres:</label>
        {musicGenres.map((g) => (
          <div key={g} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.musicGenres.includes(g)}
              onChange={() => toggleCheckbox("musicGenres", g)}
            />
            {g}
          </div>
        ))}

        <label>Favorite Beverage Brands:</label>
        {drinkBrands.map((d) => (
          <div key={d} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.beverageBrands.includes(d)}
              onChange={() => toggleCheckbox("beverageBrands", d)}
            />
            {d}
          </div>
        ))}

        <label>Favorite Apparel Brands:</label>
        {apparelOptions.map((b) => (
          <div key={b} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.apparelBrands.includes(b)}
              onChange={() => toggleCheckbox("apparelBrands", b)}
            />
            {b}
          </div>
        ))}

        <label>Favorite Food Brands:</label>
        {foodOptions.map((f) => (
          <div key={f} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.foodBrands.includes(f)}
              onChange={() => toggleCheckbox("foodBrands", f)}
            />
            {f}
          </div>
        ))}

        <label>Streaming Platforms You Use:</label>
        {streamingOptions.map((s) => (
          <div key={s} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.streamingPlatforms.includes(s)}
              onChange={() => toggleCheckbox("streamingPlatforms", s)}
            />
            {s}
          </div>
        ))}

        <label>Phone Carrier:</label>
        <select
          value={form.cellCarriers}
          onChange={(e) => setForm({ ...form, cellCarriers: e.target.value })}
        >
          <option value="">Select Carrier</option>
          {cellOptions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <label>Financial Service You Use:</label>
        <select
          value={form.bankingChoice}
          onChange={(e) => setForm({ ...form, bankingChoice: e.target.value })}
        >
          <option value="">Select Bank</option>
          {bankingOptions.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <label>What would you pay for a ticket?</label>
        <select
          value={form.ticketPrice}
          onChange={(e) => setForm({ ...form, ticketPrice: e.target.value })}
        >
          <option value="">Select Price</option>
          {ticketPrices.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <label>What events would you like LETO to host?</label>
        {eventOptions.map((ev) => (
          <div key={ev} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.eventTypes.includes(ev)}
              onChange={() => toggleCheckbox("eventTypes", ev)}
            />
            {ev}
          </div>
        ))}

        <label>What sponsor tables would you visit?</label>
        {sponsorTableOptions.map((s) => (
          <div key={s} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.sponsorTables.includes(s)}
              onChange={() => toggleCheckbox("sponsorTables", s)}
            />
            {s}
          </div>
        ))}

        <label>What artists would you like to see?</label>
        {artistOptions.map((artist) => (
          <div key={artist} className="checkbox-item">
            <input
              type="checkbox"
              checked={form.artistWishlist.includes(artist)}
              onChange={() => toggleCheckbox("artistWishlist", artist)}
            />
            {artist}
          </div>
        ))}

        <h3 style={{ color: "#D4AF37", marginTop: "30px" }}>Join LETO 🚀</h3>

        <label>Would you like to join LETO?</label>
        <select
          value={form.joinLeto}
          onChange={(e) => setForm({ ...form, joinLeto: e.target.value })}
        >
          <option value="">Select Option</option>
          <option value="Yes">Yes, I want to join</option>
          <option value="Maybe">Maybe – send me info</option>
          <option value="No">Not right now</option>
        </select>

        {form.joinLeto === "Yes" && (
          <>
            <label>Role You're Interested In:</label>
            <select
              value={form.letoRole}
              onChange={(e) => setForm({ ...form, letoRole: e.target.value })}
            >
              <option value="">Select Role</option>
              <option value="Creator">Creator (photo/video/music)</option>
              <option value="Ambassador">Campus Ambassador</option>
              <option value="Street Team">Street Team / Promo</option>
              <option value="Operations">Event Operations</option>
            </select>

            <label>Instagram or TikTok @</label>
            <input
              type="text"
              value={form.socialHandle}
              onChange={(e) => setForm({ ...form, socialHandle: e.target.value })}
            />

            <label>Why do you want to join LETO?</label>
            <input
              type="text"
              value={form.joinReason}
              onChange={(e) => setForm({ ...form, joinReason: e.target.value })}
            />
          </>
        )}

        <button type="submit">Submit Survey</button>
      </form>
    </div>
  );
}

export default SurveyForm;