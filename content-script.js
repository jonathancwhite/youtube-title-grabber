function getVideoTitles() {
	const elements = document.querySelectorAll('yt-formatted-string#video-title');

	const titles = Array.from(elements)
		.map((el) => el.textContent?.trim())
		.filter(Boolean);

	return [...new Set(titles)];
}

browser.runtime.onMessage.addListener((message) => {
	if (message?.type === 'GET_YOUTUBE_VIDEO_TITLES') {
		return Promise.resolve({
			titles: getVideoTitles(),
		});
	}

	return undefined;
});
