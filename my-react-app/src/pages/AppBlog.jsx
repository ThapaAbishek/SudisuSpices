import { useState } from "react";
import Navigation from "../compnents/Navigation";
import './AppBlog.css';

const spiceData = [
  {
    title: "Cumin: From Ancient Egypt to Nepali Achar",
    summary: "Cumin, known locally as jeera, is one of the oldest spices known to humankind. Its journey began thousands of years ago in the Middle East and Egypt...",
    full: "In Nepali cuisine, cumin is more than just a spice—it’s a foundation. Ground cumin is a must in achar, masala tarkari, and dal. At Spice Verse, we celebrate cumin not just for its flavor but also for its journey through time and taste."
  },
  {
    title: "Timur: Nepal’s Native Powerhouse Pepper",
    summary: "Unlike many spices that came to Nepal through trade, Timur (also known as Sichuan pepper) is native to the Himalayan region...",
    full: "Timur is a key ingredient in many traditional Nepali dishes. Spice Verse proudly showcases timur as a true local hero among spices."
  },
  {
    title: "Fenugreek: A Bitter Start to a Flavorful Finish",
    summary: "Fenugreek, or methi, has ancient roots in the Mediterranean and West Asia...",
    full: "In Nepali kitchens, fenugreek seeds are often the first thing added to hot oil during tadka. Though bitter, when used correctly, it adds a warm flavor."
  },
  {
    title: "Coriander: The Bridge Between Earth and Citrus",
    summary: "Coriander (dhaniya) is one of the most versatile spices in Nepali cuisine...",
    full: "Ground seeds are added to masala blends. Fresh leaves finish dal bhat. At Spice Verse, we believe coriander unites worlds of flavor."
  }
];

export default function AppBlog() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(prev => (prev === index ? null : index));
  };

  return (
    <>
      <Navigation />
      <div className="blog-container">
        {spiceData.map((spice, index) => (
          <div key={index} className="spice-box">
            <div className="spice-header">
              <h2>{spice.title}</h2>
              <button onClick={() => toggleExpand(index)}>
                {expandedIndex === index ? '-' : '+'}
              </button>
            </div>
            <p className="spice-summary">{spice.summary}</p>
            {expandedIndex === index && <p className="spice-full">{spice.full}</p>}
          </div>
        ))}
      </div>
    </>
  );
}

    