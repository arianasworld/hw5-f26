var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

document.querySelector("#play").addEventListener("click", function() {
console.log("Play Video");
video.play()
let vol = document.querySelector("#volume")
vol.innerHTML = video.volume * 100 + "%"
});

document.querySelector("#pause").addEventListener("click", function() {
console.log("Pause Video");
video.pause()
});
var video = document.querySelector("#player1");

document.querySelector("#slower").addEventListener("click", function() {
let video = document.querySelector("#player1");
video.playbackRate = video.playbackRate - 0.1*video.defaultPlaybackRate;
console.log( "The speed is ", video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
let video = document.querySelector("#player1");
video.playbackRate = video.playbackRate + 0.1*video.defaultPlaybackRate;
console.log( "The speed is ", video.playbackRate);
console.log(video.defaultPlaybackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
let video = document.querySelector("#player1");

video.currentTime = video.currentTime+10;
if (video.duration < video.currentTime) {
	video.currentTime=0, video.play()

}
console.log(video.currentTime);
});


document.querySelector("#mute").addEventListener("click", function() {
let video = document.querySelector("#player1");
console.log(video.volume)
if (video.muted == true) {
	video.muted=false 
	document.querySelector("#mute").innerHTML = "Mute";  
} else {
	video.muted=true;
	document.querySelector("#mute").innerHTML = "Unmute"; 
}
});
document.querySelector("#slider").addEventListener("input", function() {
let video = document.querySelector("#player1");
let display = document.querySelector("#volume");
video.volume=this.value / 100;
display.innerHTML=video.volume*100 + "%";
});

document.querySelector("#vintage").addEventListener("click", function() {
let video = document.querySelector("#player1");
video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
let video = document.querySelector("#player1");
video.classList.remove("oldSchool");
});







