var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

document.querySelector("#play").addEventListener("click", function() {
console.log("Play Video");
video.play()
let vol = document.querySelector("volume")
vol.innerHTML = video.volume * 100 + "%"
});

document.querySelector("#pause").addEventListener("click", function() {
console.log("Pause Video");
video.pause()
});
var video = document.querySelector("#player1");

