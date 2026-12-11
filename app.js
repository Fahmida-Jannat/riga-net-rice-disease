const input = document.querySelector('#image-input');
const dropZone = document.querySelector('#drop-zone');
const previewWrap = document.querySelector('#preview-wrap');
const preview = document.querySelector('#preview');
const remove = document.querySelector('#remove');
const analyze = document.querySelector('#analyze');
const status = document.querySelector('#status');
const emptyResult = document.querySelector('#empty-result');
const result = document.querySelector('#result');
const prediction = document.querySelector('#prediction');
const confidence = document.querySelector('#confidence');
const warning = document.querySelector('#warning');
const probabilities = document.querySelector('#probabilities');
const explanation = document.querySelector('#explanation');
const gradcam = document.querySelector('#gradcam');
const apiConnected = Boolean(window.RIGANET_API_BASE);

let selectedFile = null;

if (!apiConnected) {
  status.textContent = 'Public research site: start the local demo server to run a live prediction.';
}

function resetResult() {
  emptyResult.hidden = false;
  result.hidden = true;
  explanation.hidden = true;
  probabilities.innerHTML = '';
}

function selectFile(file) {
  if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    status.textContent = 'Please select a JPG, PNG, or WEBP image.';
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    status.textContent = 'Image must be smaller than 10 MB.';
    return;
  }
  selectedFile = file;
  preview.src = URL.createObjectURL(file);
  previewWrap.hidden = false;
  analyze.disabled = false;
  status.textContent = `${file.name} is ready for analysis.`;
  resetResult();
}

input.addEventListener('change', () => selectFile(input.files[0]));
['dragenter', 'dragover'].forEach((name) => dropZone.addEventListener(name, (event) => {
  event.preventDefault();
  dropZone.classList.add('dragging');
}));
['dragleave', 'drop'].forEach((name) => dropZone.addEventListener(name, (event) => {
  event.preventDefault();
  dropZone.classList.remove('dragging');
}));
dropZone.addEventListener('drop', (event) => selectFile(event.dataTransfer.files[0]));

remove.addEventListener('click', () => {
  selectedFile = null;
  input.value = '';
  preview.src = '';
  previewWrap.hidden = true;
  analyze.disabled = true;
  status.textContent = 'Choose an image to start.';
  resetResult();
});

function renderProbabilities(items) {
  probabilities.innerHTML = '';
  items.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'probability-row';
    row.innerHTML = `<span>${item.class_name}</span><div><i style="width:${item.percentage}%"></i></div><b>${item.percentage.toFixed(2)}%</b>`;
    probabilities.appendChild(row);
  });
}

analyze.addEventListener('click', async () => {
  if (!selectedFile) return;
  if (!apiConnected) {
    status.textContent = 'Live inference is available in local-demo mode. See “Run a live demo” below.';
    return;
  }
  analyze.disabled = true;
  status.textContent = 'Running secure model inference…';
  const formData = new FormData();
  formData.append('image', selectedFile);
  try {
    const response = await fetch(`${window.RIGANET_API_BASE.replace(/\/$/, '')}/predict`, { method: 'POST', body: formData });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || 'Prediction failed.');
    emptyResult.hidden = true;
    result.hidden = false;
    prediction.textContent = data.prediction;
    confidence.textContent = `${data.confidence.toFixed(2)}% confidence`;
    warning.hidden = !data.low_confidence;
    renderProbabilities(data.probabilities);
    if (data.gradcam_overlay) {
      gradcam.src = data.gradcam_overlay;
      explanation.hidden = false;
    }
    status.textContent = 'Analysis completed.';
  } catch (error) {
    status.textContent = `Analysis failed: ${error.message}`;
  } finally {
    analyze.disabled = false;
  }
});
