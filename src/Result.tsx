// Result.tsx
import { type ResultProps } from "./types";
import { useState } from "react";
import { findBitrate } from "./main.ts";

interface ExtendedResultProps extends ResultProps {
  style?: React.CSSProperties; 
}

function Result({ name, imageUrl, audioUrl, album, author, year, style }: ExtendedResultProps) {
  const [isLooping, setIsLooping] = useState(false);
  const [bitrate, setBitrate] = useState("_320.mp4");

  return (
    <div style={style}>
      {/* Container carefully designed to rest safely within our 260px boundaries */}
      <div style={{
        border: "1px solid white", 
        borderRadius: "10px", 
        margin: "5px", 
        padding: "12px", 
        fontFamily: "monospace, Arial, sans-serif",
        backgroundColor: "#111",
        color: "white",
        height: "245px", 
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}>
        <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
          {/* CRITICAL FIX: Explicit dimensions prevent image blowout layout issues */}
          <img 
            src={imageUrl} 
            alt={name} 
            style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "6px" }} 
          />
          <div>
            <h3 style={{ margin: "0 0 4px 0", fontSize: "1.1rem" }}>{name}</h3>
            <p style={{ margin: "0", color: "#aaa", fontSize: "0.9rem" }}>Album - {album}</p>
          </div>
        </div>

        <audio src={findBitrate(audioUrl, bitrate)} controls={true} loop={isLooping ?? false} style={{ width: "100%", margin: "8px 0" }} />

        <div id='playback' style={{ display: "flex", alignItems: "center", fontSize: "0.85rem" }}>
          <abbr id="loop">Loop</abbr>
          <input id="repeat" type="checkbox" checked={isLooping} onChange={() => setIsLooping(!isLooping)} />
          
          <abbr style={{marginLeft:"2%", borderLeft:"1px solid white", paddingLeft:"2%"}}>author: {author}</abbr>
          <abbr style={{marginLeft:"2%", borderLeft:"1px solid white", paddingLeft:"2%"}}>year: {year}</abbr>
          <abbr style={{marginLeft:"2%", borderLeft:"1px solid white", paddingLeft:"2%"}}>bitrate:</abbr>
          
          <select style={{marginLeft:"2%", padding:"2px", backgroundColor:"black", color:"white", border:"1px solid white"}} value={bitrate} onChange={(e) => setBitrate(e.target.value)}>
            <option className="kbps" value="_12.mp4">12 kbps</option>
            <option className="kbps" value="_48.mp4">48 kbps</option>
            <option className="kbps" value="_96.mp4">96 kbps</option>
            <option className="kbps" value="_160.mp4">160 kbps</option>
            <option className="kbps" value="_320.mp4">320 kbps</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default Result;