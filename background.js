chrome.action.onClicked.addListener((tab) => {
    // Make sure we only run this on YouTube
    if (tab.url && tab.url.includes("youtube.com")) {
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: toggleVideoZoom
        });
    }
});

function toggleVideoZoom() {
    let style = document.getElementById('youtube-ultrawide-zoom-style');
    if (style) {
        style.remove();
    } else {
        style = document.createElement('style');
        style.id = 'youtube-ultrawide-zoom-style';
        style.textContent = `
            .html5-video-container {
                width: 100% !important;
                height: 100% !important;
            }
            video.html5-main-video {
                object-fit: cover !important;
                width: 100% !important;
                height: 100% !important;
                left: 0 !important;
                top: 0 !important;
                transform: none !important;
            }
        `;
        document.head.appendChild(style);
    }
}