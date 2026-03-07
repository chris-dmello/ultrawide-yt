chrome.action.onClicked.addListener((tab) => {
    // Make sure we only run this on YouTube
    if (tab.url && tab.url.includes("youtube.com")) {
        chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: toggleVideoZoom
        });
    }
});

// This function gets injected into the YouTube page
function toggleVideoZoom() {
    const video = document.querySelector('video');
    if (video) {
        // 'cover' zooms the video to fill the screen, cropping the overflow
        // 'contain' is the default behavior (showing black bars)
        if (video.style.objectFit === 'cover') {
            video.style.objectFit = 'contain';
        } else {
            video.style.objectFit = 'cover';
        }
    }
}