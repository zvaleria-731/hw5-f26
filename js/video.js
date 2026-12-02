let video = document.getElementById("player1");
const slider = document.getElementById("slider");

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	video.currentTime = 0;
	video.defaultPlaybackRate = 1;
	video.volume = 1;
	video.pause();
	console.log("Auto play is set to false");
	video.loop = false;
	console.log("Loop is set to false");
});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play();
	document.querySelector("#volume").textContent = `${slider.value}%`;
	let vol = video.volume;
	console.log("Current volume is:", vol);
})

document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause();
})

document.querySelector("#slower").addEventListener("click", function() {
	console.log("Slow down Video");
	let speed = video.playbackRate;
	video.playbackRate = 0.9 * speed;
	console.log("Speed is ",video.playbackRate);
})

document.querySelector("#faster").addEventListener("click", function() {
	console.log("Speed up Video");
	let speed = video.playbackRate;
	video.playbackRate = speed / 0.9;
	console.log("Speed is ",video.playbackRate);
})

document.querySelector("#skip").addEventListener("click", function() {
	let current_time = video.currentTime;
	if ((current_time + 10) > video.duration){
		video.currentTime = 0;
	}
	else{
		video.currentTime = video.currentTime + 10;
	}
	console.log("Video current time is ",video.currentTime);
})

document.querySelector("#mute").addEventListener("click", function() {
	let text = document.querySelector("#mute").textContent;
	if (text === "Mute"){
		console.log("Mute");
		video.volume = 0;
		slider.value = 0;
		document.querySelector("#volume").textContent = `${slider.value}%`;
		document.querySelector("#mute").textContent = "Unmute"
	}
	else{
		console.log("Unmute");
		video.volume = 1;
		slider.value = 100;
		document.querySelector("#volume").textContent = `${slider.value}%`;
		document.querySelector("#mute").textContent = "Mute"
	}
})


slider.addEventListener('change',function(){
	video.volume = slider.value / 100;
	document.querySelector("#volume").textContent = `${slider.value}%`;
	console.log("The current value is ",video.volume);
})

document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add('oldSchool');
})

document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove('oldSchool');
})