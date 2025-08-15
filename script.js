function animateNeedleTo(targetValue) {
    let value = 0;
    let needle = document.getElementById("needle");
    let speedDisplay = document.getElementById("speed");
    let maxValue = 1000;

    let interval = setInterval(() => {
        if (value >= targetValue) {
            clearInterval(interval);
        } else {
            value += 10; // increment speed
            speedDisplay.textContent = value;
            // Map value to rotation (-120° to 120°)
            let rotation = -120 + (value / maxValue) * 240;
            needle.style.transform = `translate(-50%, -100%) rotate(${rotation}deg)`;
        }
    }, 20);
}

async function startTest() {
    let resultsElem = document.getElementById("results");
    resultsElem.innerHTML = "Ping: ...<br>Download: ...<br>Upload: ...";

    // Fake test values (replace with real test logic if needed)
    let ping = Math.floor(Math.random() * 50) + 10;
    let download = Math.floor(Math.random() * 1000); // 0-1000 Mbps
    let upload = Math.floor(Math.random() * 100) + 10;

    // Animate needle to download speed
    animateNeedleTo(download);

    // Show results after animation
    setTimeout(() => {
        resultsElem.innerHTML = `Ping: ${ping} ms<br>Download: ${download} Mbps<br>Upload: ${upload} Mbps`;
    }, (download / 10) * 20 + 200); // wait until animation done
}