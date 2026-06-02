import {type ResultProps} from "./types";
import {useState} from "react";


function Result({ name, imageUrl, audioUrl, album , author,year}: ResultProps) {
const [isLooping, setIsLooping] = useState(false);
const [isLiked, setIsLiked] = useState(false);

  return (
    <div style={{border:"1px solid white",borderRadius:"10px",margin:"1%",padding:"1%",fontFamily:"monospace,Arial, sans-serif"}}>
      <h3>{name}</h3>
      <img src={imageUrl} alt={name} />
      <audio  src={audioUrl} controls={true} loop={isLooping??false} />
      <div id='playback'>
        <abbr id="loop">Loop</abbr>
      <input id="repeat" type="checkbox" checked={isLooping} onChange={() => setIsLooping(!isLooping)} />
      <button id = "like" onClick={() => setIsLiked(!isLiked)}>
        {isLiked ? "❤️" : "🤍"}
      </button>
     <abbr style={{marginLeft:"2%",borderLeft:"1px solid white",padding:"1%"}}>author : {author}</abbr>
     <abbr style={{marginLeft:"2%",borderLeft:"1px solid white",padding:"1%"}}> year : {year}</abbr>

       </div>
      <p>Album - {album}</p>
    </div>
  );
}



export default Result 
