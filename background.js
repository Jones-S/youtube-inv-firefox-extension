console.log('🪦 — Never see youtube ads again!');
// YouTube → Brave
// Intercepts YouTube video links and sends them to open.html, which copies the
// YouTube URL to the clipboard and hands the video to Brave via the
// openinbrave:// link handled by the OpenInBrave helper app.

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

// Function to extract video ID from various YouTube URL formats
function extractVideoId(url) {
  try {
    const urlObj = new URL(url);
    let id = null;

    // Standard youtube.com/watch?v=VIDEO_ID
    if (urlObj.hostname.includes('youtube.com') && urlObj.pathname === '/watch') {
      id = urlObj.searchParams.get('v');
    }

    // Short format youtu.be/VIDEO_ID
    else if (urlObj.hostname === 'youtu.be') {
      id = urlObj.pathname.slice(1);
    }

    // Embedded format youtube.com/embed/VIDEO_ID
    // Shorts format youtube.com/shorts/VIDEO_ID
    else if (urlObj.hostname.includes('youtube.com') &&
             (urlObj.pathname.startsWith('/embed/') || urlObj.pathname.startsWith('/shorts/'))) {
      id = urlObj.pathname.split('/')[2];
    }

    return id && VIDEO_ID.test(id) ? id : null;
  } catch (e) {
    console.error('Error parsing URL:', e);
    return null;
  }
}

// Listen for web requests to YouTube
browser.webRequest.onBeforeRequest.addListener(
  function(details) {
    const videoId = extractVideoId(details.url);

    if (videoId) {
      const handoffUrl = `${browser.runtime.getURL('open.html')}?v=${videoId}`;
      console.log(`Sending ${details.url} to Brave`);
      return { redirectUrl: handoffUrl };
    }

    // If no video ID found, allow the request to proceed normally
    return {};
  },
  {
    urls: [
      "*://*.youtube.com/watch?*",
      "*://*.youtube.com/embed/*",
      "*://*.youtube.com/shorts/*",
      "*://youtu.be/*"
    ],
    types: ["main_frame"]
  },
  ["blocking"]
);

console.log('YouTube to Brave redirector loaded');
