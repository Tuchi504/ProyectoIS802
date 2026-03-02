const inputArchives = document.getElementById("caputator_file");
const inputVideo = document.getElementById("caputator_video");
const inputAudio = document.getElementById("caputator_audio");
containerArchives = document.getElementById("showman");
sendButton = document.getElementById("submit_botton");
contentbox = document.getElementById("content_box");

let action = new action_report();

inputArchives.addEventListener("change", action_report.showFiles.bind(null,containerArchives));
inputVideo.addEventListener("change", action_report.showVideos.bind(null,containerArchives));
inputAudio.addEventListener("change", action_report.showAudios.bind(null,containerArchives));

sendButton.addEventListener("click",action_report.send.bind(null,contentbox,inputArchives));