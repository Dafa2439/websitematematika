let currentTopic = 'komposisi';

function switchTopic(topic, el) {
  currentTopic = topic;

  document.querySelectorAll('.top-nav-links a').forEach(a => a.classList.remove('active'));
  if (el) el.classList.add('active');

  document.getElementById('sidenav-komposisi').style.display = topic === 'komposisi' ? 'block' : 'none';
  document.getElementById('sidenav-invers').style.display   = topic === 'invers'     ? 'block' : 'none';

  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));

  const overviewId = topic === 'komposisi' ? 'k-overview' : 'i-overview';
  document.getElementById(overviewId).classList.add('active');

  const sideLinks = document.querySelectorAll('#sidenav-' + topic + ' .side-nav-list a');
  sideLinks.forEach(a => a.classList.remove('active'));
  if (sideLinks[0]) sideLinks[0].classList.add('active');
}

function switchSub(sectionId, el, topic) {
  document.querySelectorAll('.content-section[data-topic="' + topic + '"]')
    .forEach(s => s.classList.remove('active'));

  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active');

  const sideNav = document.getElementById('sidenav-' + topic);
  if (sideNav) {
    sideNav.querySelectorAll('.side-nav-list a').forEach(a => a.classList.remove('active'));
  }

  if (el) {
    el.classList.add('active');
  } else if (sideNav) {
    sideNav.querySelectorAll('.side-nav-list a').forEach(a => {
      if (a.getAttribute('onclick') && a.getAttribute('onclick').includes(sectionId)) {
        a.classList.add('active');
      }
    });
  }

  window.scrollTo({ top: 100, behavior: 'smooth' });
}