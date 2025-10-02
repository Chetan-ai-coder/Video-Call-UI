let stream = null;

const video = document.getElementById('video');

const snap = document.getElementById('snap');

const ctx = snap.getContext('2d')

document.getElementById('startCam').onclick = async () => {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        video.srcObject = stream;
        document.getElementById('camera').querySelector('video').style.display = 'block';
    } catch (e) { alert('Camera error: ' + e.message); }
};

document.getElementById('takePhoto').onclick = () => {
    if (!stream) return alert('Start camera first');
    ctx.drawImage(video, 0, 0, snap.width, snap.height);
    snap.style.display = 'block';
}

document.getElementById('stopCam').onclick = () => {
    if (stream) {
        stream.getTracks().forEach(t => t.stop()); stream = null; video.srcObject = null; snap.style.display = 'none';
    };
};

let participantsBtn = document.getElementById('participants');
let messagesBtn = document.getElementById('messages');

participantsBtn.onclick = () => {
    partBtncolor();
};

messagesBtn.onclick = () => {
    messBtncolor();
}

function partBtncolor() {

    // Get current background color in JS
    let currentColor = window.getComputedStyle(participantsBtn).backgroundColor;

    // Check if it's light gray (F0F0F0)
    if (currentColor === "rgb(240, 240, 240)") {
        participantsBtn.style.backgroundColor = "transparent"; // or "" to remove
        participantsBtn.style.border = "none";
    } else {
        participantsBtn.style.backgroundColor = "#F0F0F0";
        participantsBtn.style.border = "solid 1px #FCFCFC";
    }
};

function messBtncolor() {

    // Get current background color in JS
    let currentColor = window.getComputedStyle(messagesBtn).backgroundColor;

    // Check if it's light gray (F0F0F0)
    if (currentColor === "rgb(240, 240, 240)") {
        messagesBtn.style.backgroundColor = "transparent"; // or "" to remove
        messagesBtn.style.border = "none";
    } else {
        messagesBtn.style.backgroundColor = "#F0F0F0";
        messagesBtn.style.border = "solid 1px #FCFCFC";
    }
};
