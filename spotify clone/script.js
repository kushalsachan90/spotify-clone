

let currentsong=new Audio();
function convertToMinuteSecond(totalSeconds) {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    // always show 2 digits
    let mm = String(minutes).padStart(2, '0');
    let ss = String(seconds).padStart(2, '0');

    return mm + ":" + ss;
}
async function getSongs(){

let a=await fetch("http://127.0.0.1:3000/folders/");
let response= await a.text();       // yahan se hame sirf string milegi

let div=document.createElement("div");
div.innerHTML=response;                // ab isse ye hoga ki jo string hame mili hai use actual dom tree mein convert karenge taki uske sare elements hmm le sake
let as=div.getElementsByTagName("a");    //sare anchor tags milege hame yahan
let songs=[];
for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if(element.href.endsWith('.mp3') ){
        songs.push(element.href.split("%5Cfolders%5C")[1]);
    }
}
return songs;
}
const playMusic=(track,pause=false)=>{
// let audio=new Audio("/folders/"+track);

currentsong.src="/folders/"+track;
if(!pause){
currentsong.play();
play.src="pause.svg"
}
document.querySelector(".songinfo").innerHTML=decodeURI(track);
document.querySelector(".songtime").innerHTML="00:00"
}

async function main(){
    
    //getting the list of all the song
let songs= await getSongs();
 playMusic(songs[0],true)
console.log(songs);
let songul=document.querySelector('.songlist').getElementsByTagName("ul")[0];
for (const song of songs) {
    let songName = song.replaceAll("%20"," ");
    // songName=songName.replace(/\s*\d+\s*Kbps\.mp3$/i, "");    //jab bhi revise karo to ek bar iska revision karo that how it works
    songul.innerHTML+=`<li style="gap:10px"> 
    
        <img src="music.svg" alt="music">
    <div class="info"> ${songName} </div>    <img src="playmusic.svg" alt="play"> </li>`;
}
// attach event listener
  Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
    
    e.addEventListener("click",elements=>{
        console.log(e.querySelector(".info").innerHTML)
        playMusic(e.querySelector(".info").textContent.trim())
    })
  
   
});
play.addEventListener("click",()=>{
    if(currentsong.paused){
        currentsong.play();
        play.src="pause.svg"
    }
    else {
        currentsong.pause()
        play.src="playbutton.svg"
    }
})
currentsong.addEventListener("timeupdate",()=>{
    console.log(currentsong.currentTime,currentsong.duration);
    document.querySelector(".songtime").innerHTML=`${convertToMinuteSecond(Math.floor(currentsong.currentTime))}/${convertToMinuteSecond(Math.floor(currentsong.duration||0))}`
       if (!isNaN(currentsong.duration)){
    document.querySelector(".circle").style.left=(currentsong.currentTime/currentsong.duration)*100+"%";}
  
})
document.querySelector(".seekbar").addEventListener("click", e => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width);
    document.querySelector(".circle").style.left = percent * 100 + "%";
    currentsong.currentTime = percent * currentsong.duration;  // seek audio
});
}
main();                        