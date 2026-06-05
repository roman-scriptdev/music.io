import {type JioSaavnResponse} from './types.ts'





async function getSong(song: string,page:string|number): Promise<JioSaavnResponse | null> {

        String(song)
        console.log('Searching for:', song)
        const URL = `https://music-io-api.vercel.app/api/search/songs?query=${encodeURIComponent(song)}&page=${page}&limit=40`;
     try {
         const res =  await fetch(URL);
         if(!res.ok) {
             console.error('Search request failed with status', res.status)
             return null
         }
         let re3:JioSaavnResponse = await res.json();
         //console.dir(re3);
         return re3;
     } catch (err) {
         console.error('getSong error', err)
         return null
     }
}

export function findBitrate (audioUrl:string, bitrate:string) {
    let idx1 = audioUrl.lastIndexOf("_");
    let idx2 = audioUrl.lastIndexOf(".mp4");
    if (idx1 !== -1 && idx2 !== -1 && idx2 > idx1) {
        let main = audioUrl.substring(0, idx1) + bitrate ;
        // console.log(main);
        return main;
    }
}

//for future likes code is below 

// async function storeLike (songName:string) {
// const history = await localStorage.getItem("likedSongs") ?? '';
// await localStorage.setItem("likedSongs", history + songName + ",");
// }

// async function removeLike(songName:string){
//     const history = await localStorage.getItem("likedSongs") ?? '';
//     const updatedHistory = history.replace(new RegExp(`${songName},?`), '');
//     await localStorage.setItem("likedSongs", updatedHistory);
// }

// async function getLikedSongs() {

// }

// export default storeLike;

//for future is above

export default getSong;