// Hand-off page: copies the YouTube URL to the clipboard, then opens the video
// in Brave through the openinbrave:// link (handled by the OpenInBrave helper app).
const videoId = new URLSearchParams(location.search).get('v');
const status = document.getElementById('status');

if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) {
  status.textContent = 'No valid YouTube video ID found.';
} else {
  const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const braveUrl = `openinbrave://watch?v=${videoId}`;

  document.getElementById('invidious').href = `https://inv.nadeko.net/watch?v=${videoId}`;
  document.getElementById('retry').href = braveUrl;

  navigator.clipboard.writeText(youtubeUrl).catch(err => {
    status.textContent = 'Could not copy the YouTube link to your clipboard.';
    console.error('Failed to copy YouTube URL to clipboard:', err);
  });

  // This tab has done its job once the link was handed off. The page loses
  // focus both to Firefox's "open with OpenInBrave?" prompt and to Brave, so
  // tidy up only when focus comes back: go back to the page the link was
  // clicked on, or close the tab if it was opened just for this link.
  async function done() {
    if (history.length > 1) {
      history.back();
    } else {
      const tab = await browser.tabs.getCurrent();
      browser.tabs.remove(tab.id);
    }
  }
  window.addEventListener('blur', () => {
    window.addEventListener('focus', done, { once: true });
  }, { once: true });

  console.log(`Opening ${braveUrl}`);
  location.href = braveUrl;
}
