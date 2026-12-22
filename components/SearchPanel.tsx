"use client";
import { useState } from "react";

const tabs = ["Buy", "Rent", "AI ✦"];

export default function SearchPanel() {
  const [tab, setTab] = useState(tabs[0]);
  return (
    <div className="wrap search">
      <div className="tabs">
        {tabs.map((t) => (
          <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <form action="/properties">
        <input type="hidden" name="mode" value={tab} />
        <label>Type
          <select name="type"><option>Residential</option><option>Commercial</option></select>
        </label>
        <label>Where
          <input name="q" placeholder="Search by location, project, builder, or PIN code…" />
        </label>
        <button className="btn">Browse Properties</button>
      </form>
    </div>
  );
}
