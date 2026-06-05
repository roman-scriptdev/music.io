// Search.tsx
import { useState } from "react";
import { FixedSizeList as List } from "react-window";
import type { ListChildComponentProps } from "react-window";
// 1. Bulletproof module grab to circumvent version type friction entirely
// @ts-ignore
import ReactWindowInfiniteLoaderModule from "react-window-infinite-loader";
import getSong from "./main.ts";
import Result from "./Result.tsx";
import { type JioSaavnResponse } from "./types.ts";

const moduleLib = ReactWindowInfiniteLoaderModule as any;
const InfiniteLoader = (moduleLib.InfiniteLoader || moduleLib.default || moduleLib);

interface SongItem {
  name: string;
  imageUrl: string;
  audioUrl: string;
  album: string;
  author: string;
  year: string;
}

function SearchBar() {
  const [query, setQuery] = useState<string>("");
  const [songs, setSongs] = useState<SongItem[]>([]);
  const [page, setPage] = useState<number>(1);
  const [hasNextPage, setHasNextPage] = useState<boolean>(true); 

  const handleSearch = async () => {
    const searchQuery = query.trim() || "Rick roll";
    setPage(1); 
    setHasNextPage(true);
    
    const result: JioSaavnResponse | any = await getSong(searchQuery, 1);

    if (result?.success === true && result?.data?.results?.length > 0) {
      const formattedSongs = formatData(result.data.results);
      setSongs(formattedSongs);
    } else {
      setSongs([]);
    }
  };

  const loadMoreItems = async (_startIndex: number, _stopIndex: number) => {
    const nextPage = page + 1;
    const searchQuery = query.trim() || "Rick roll";
    
    const result: JioSaavnResponse | any = await getSong(searchQuery, nextPage);

    if (result?.success === true && result?.data?.results?.length > 0) {
      const formattedSongs = formatData(result.data.results);
      setSongs((prevSongs) => [...prevSongs, ...formattedSongs]);
      setPage(nextPage);
    } else {
      setHasNextPage(false);
    }
  };

  const formatData = (results: any[]) => {
    return results.map((item: any) => ({
      name: item.name,
      imageUrl: item.image?.[1 || 0]?.url || null,
      audioUrl: item.downloadUrl?.[4]?.url || null,
      album: item.album?.name || null,
      author: item.artists?.primary?.[0]?.name || "Unknown Artist",
      year: item.year || "Unknown Year",
    }));
  };

  const Row = ({ index, style, data }: ListChildComponentProps) => {
    const song = data[index];

    if (!song) {
      return <div style={{ ...style, color: "white", padding: "10px" }}>Loading more tracks...</div>;
    }

    return (
      <Result
        style={style} 
        name={song.name.replaceAll("&quot;"," ")}
        imageUrl={song.imageUrl}
        audioUrl={song.audioUrl}
        album={song.album}
        author={song.author}
        year={song.year}
      />
    );
  };

  const itemCount = hasNextPage ? songs.length + 1 : songs.length;
  const isItemLoaded = (index: number) => !hasNextPage || index < songs.length;

  return (
    // 2. Added explicit boundaries so inputs and lists don't stretch indefinitely wide
    <div id="searchContainer" style={{ margin: "0%", padding: "1%" ,width:"100%",maxWidth:"100%",display:"flex"}}>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          id="searchBar"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for songs, artists, albums..."
          style={{ flex: 1, padding: "10px", borderRadius: "5px" }}
        />
        <button id="searchButton" onClick={handleSearch} style={{ padding: "10px 20px" }}>
          Search
        </button>
      </div>

      <div id="resultsContainer" style={{ width: "100%" }}>
        {songs.length > 0 && (
          <InfiniteLoader
            isItemLoaded={isItemLoaded}
            itemCount={itemCount}
            loadMoreItems={loadMoreItems}
          >
            {({ onItemsRendered, ref }: { onItemsRendered: any; ref: any }) => (
              <List
                height={550}                  
                width="95vw"                  
                itemSize={260}            
                itemCount={itemCount}
                onItemsRendered={onItemsRendered}
                ref={ref}
                itemData={songs}              
              >
                {Row}
              </List>
            )}
          </InfiniteLoader>
        )}
      </div>
    </div>
  );
}

export default SearchBar;