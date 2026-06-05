import {type ResultProps} from "./types";
import {useState} from "react";
import {findBitrate} from "./main.ts";

function Result({ name, imageUrl, audioUrl, album , author,year}: ResultProps) {
const [isLooping, setIsLooping] = useState(false);
const [bitrate, setBitrate] = useState("_320.mp4");

  return (
    <div style={{border:"1px solid white",borderRadius:"10px",margin:"1%",padding:"1%",fontFamily:"monospace,Arial, sans-serif"}}>
      <h3>{name}</h3>
      <img src={imageUrl} alt={name} />

      <audio  src={findBitrate(audioUrl, bitrate)} controls={true} loop={isLooping??false} />

      <div id='playback'>
        <abbr id="loop">Loop</abbr>
      <input id="repeat" type="checkbox" checked={isLooping} onChange={() => setIsLooping(!isLooping)} />
      
     <abbr style={{marginLeft:"2%",borderLeft:"1px solid white",padding:"1%"}}>author : {author}</abbr>
     <abbr style={{marginLeft:"2%",borderLeft:"1px solid white",padding:"1%"}}> year : {year}</abbr>
     <abbr style={{marginLeft:"2%",borderLeft:"1px solid white",padding:"1%"}}> bitrate :</abbr>
<select style={{marginLeft:"2%",padding:"1%",backgroundColor:"black",color:"white"}} value={bitrate} onChange={(e) => setBitrate(e.target.value)}>
  <option className="kbps" value="_12.mp4">12 kbps</option>
  <option className="kbps" value="_48.mp4">48 kbps</option>
  <option className="kbps" value="_96.mp4">96 kbps</option>
  <option className="kbps" value="_160.mp4">160 kbps</option>
  <option className="kbps" value="_320.mp4">320 kbps</option>
</select>
       </div>
      <p>Album - {album}</p>
    </div>
  );
}



export default Result 
