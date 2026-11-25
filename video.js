const video = document.querySelector('#overview-video');
const playButton = document.querySelector('.video-play');

video.controls = false;
playButton.hidden = false;

playButton.addEventListener('click', async () => {
  video.controls = true;
  try {
    await video.play();
  } catch {
    // Native controls remain available if the browser cannot start playback.
  }
  video.focus();
  playButton.hidden = true;
});
