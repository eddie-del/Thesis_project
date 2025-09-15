const used = 500;
const total = 10000;
const percent = (used / total) * 100;

document.getElementById('quota-text').textContent = `${used} / ${total} requests`;
document.getElementById('quota-bar').style.width = percent + '%';

function showTab(tab) {
    document.getElementById('tsCode').classList.add('hidden');
    document.getElementById('curlCode').classList.add('hidden');
    document.getElementById('tsTab').classList.remove('text-blue-600','border-b-2','border-blue-600');
    document.getElementById('curlTab').classList.remove('text-blue-600','border-b-2','border-blue-600');

    if (tab === 'ts') {
      document.getElementById('tsCode').classList.remove('hidden');
      document.getElementById('tsTab').classList.add('text-blue-600','border-b-2','border-blue-600');
    } else {
      document.getElementById('curlCode').classList.remove('hidden');
      document.getElementById('curlTab').classList.add('text-blue-600','border-b-2','border-blue-600');
    }
  }