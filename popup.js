const grabBtn = document.getElementById('grabBtn');
const copyBtn = document.getElementById('copyBtn');
const statusEl = document.getElementById('status');
const titlesEl = document.getElementById('titles');

let currentTitles = [];

function setStatus(message) {
	statusEl.textContent = message;
}

function renderTitles(titles) {
	titlesEl.innerHTML = '';

	if (!titles.length) {
		setStatus('No video titles found on this page.');
		return;
	}

	titles.forEach((title) => {
		const li = document.createElement('li');
		li.textContent = title;
		titlesEl.appendChild(li);
	});

	setStatus(`Found ${titles.length} title${titles.length === 1 ? '' : 's'}.`);
}

async function getActiveTab() {
	const tabs = await browser.tabs.query({ active: true, currentWindow: true });
	return tabs[0];
}

async function grabTitles() {
	try {
		setStatus('Scanning page...');

		const tab = await getActiveTab();

		if (!tab?.id) {
			setStatus('Could not find the active tab.');
			return;
		}

		const response = await browser.tabs.sendMessage(tab.id, {
			type: 'GET_YOUTUBE_VIDEO_TITLES',
		});

		currentTitles = response?.titles ?? [];
		renderTitles(currentTitles);
	} catch (error) {
		console.error(error);
		setStatus('Could not read titles from this page. Open a YouTube page and try again.');
	}
}

async function copyTitles() {
	if (!currentTitles.length) {
		setStatus('Nothing to copy yet. Grab titles first.');
		return;
	}

	try {
		await navigator.clipboard.writeText(currentTitles.join('\n'));
		setStatus(
			`Copied ${currentTitles.length} title${currentTitles.length === 1 ? '' : 's'} to clipboard.`,
		);
	} catch (error) {
		console.error(error);
		setStatus('Failed to copy titles.');
	}
}

grabBtn.addEventListener('click', grabTitles);
copyBtn.addEventListener('click', copyTitles);
