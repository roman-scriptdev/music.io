import { useState } from "react";
import getSong from "./main.ts";
import Result from "./Result.tsx";
import { type JioSaavnResponse } from "./types.ts";

// Define a type for the formatted song object
interface SongItem {
  name: string;
  imageUrl: string;
  audioUrl: string;
  album: string;
  author: string;
  year: string;
}


function SearchBar() {
//   const [query, setQuery] = useState<string>("");
  const [songs, setSongs] = useState<SongItem[]>([]);


  const handleSearch = async () => {
     let  queryContainer = document.getElementById("searchBar") as HTMLInputElement;
     let query = queryContainer.value.trim().toString()??"Rick roll";

    // TODO :  later make security better here line below 
    const result: JioSaavnResponse | any = await getSong(query??"Rick roll");

    if (result?.success == true && result?.data?.results?.length > 0) {
      // Map the API results into a clean, structured array
      const formattedSongs = result.data.results.map((item: any) => ({
        name: item.name,
        imageUrl: item.image?.[1 || 0]?.url || null,
        audioUrl: item.downloadUrl?.[4]?.url || null,
        album: item.album?.name || null,
        author: item.artists?.primary?.[0]?.name || "Unknown Artist",
        year: item.year || "Unknown Year",
      }));

      setSongs(formattedSongs);
    } else {
      setSongs([]); // Clear results if nothing found
    }
  };

  return (
    <div id="searchContainer">
      <input
        id="searchBar"
        type="text"
        placeholder="Search for songs, artists, albums..."
      />
      <button id="searchButton" onClick={handleSearch}>
        Search
      </button>

      {/* Render the list of results below the search bar */}
      <div id="resultsContainer">
        {songs.map((song, index) => (
       <Result
  key={index}
  name={song.name}
  imageUrl={song.imageUrl}
  audioUrl={song.audioUrl}
  album={song.album}
  author={song.author}
  year={song?.year}
/>
        ))}
      </div>
    </div>
  );
}



export default SearchBar;
