/* The short preview contains three three-second excerpts of the real recording. */
(() => {
  const project = document.querySelector('#knowledge-search');
  const video = project?.querySelector('.product-video');
  const navigation = project?.querySelector('.folio-moments');
  if (!video || !navigation) return;
  const buttons = [...navigation.querySelectorAll('button')];
  const detail = project.querySelector('.folio-moment-detail');
  const explanations = [
    'Start with a document in your workspace.',
    'Ask a question about its contents.',
    'Open the cited passage and check the evidence.'
  ];
  let pending = null;
  function update() {
    // Media seeking can land a fraction of a millisecond before a chapter boundary.
    const current = Math.min(2, Math.floor((video.currentTime + 0.001) / 3));
    buttons.forEach((button, i) => {
      if (i === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      button.style.setProperty('--moment-progress', Math.min(1, Math.max(0, (video.currentTime - i * 3) / 3)));
    });
    detail.textContent = explanations[current];
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const time = Number(button.dataset.previewTime);
    // Scrubbing never starts playback or changes the visitor's pause choice.
    if (video.readyState < 1) {
      pending = time;
      video.preload = 'metadata';
      video.load();
    } else video.currentTime = time;
  }));
  video.addEventListener('loadedmetadata', () => {
    if (pending !== null) { video.currentTime = pending; pending = null; }
    update();
  });
  ['timeupdate', 'seeked', 'emptied'].forEach(event => video.addEventListener(event, update));
  navigation.hidden = false;
  detail.hidden = false;
  update();
})();
