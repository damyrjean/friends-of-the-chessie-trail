// Shared header and footer for every page.
// To add or rename a menu item, edit the NAV list below. It updates on every page.
{
  const NAV = [
    ['index.html', 'Home'],
    ['explore.html', 'Explore the Trail'],
    ['partners.html', 'Partners'],
    ['minutes.html', 'Newsletters & Minutes'],
    ['contact.html', 'Contact'],
    ['membership.html', 'Join / Renew', 'cta']
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const logo = `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="#e3a72f"/>
    <path d="M4 27 L14 15 L20 22 L26 13 L36 27 Z" fill="#1f4a33"/>
    <path d="M3 29 Q20 24 37 29 L37 31 Q20 27 3 31 Z" fill="#22717f"/>
    <rect x="9" y="32" width="22" height="2" rx="1" fill="#173826"/></svg>`;

  const head = document.getElementById('site-head');
  if (head) {
    head.className = 'site-head';
    head.innerHTML = `<div class="head-in">
      <a class="brand" href="index.html">${logo}<span>Friends of the Chessie Trail<small>Lexington to Buena Vista, Virginia</small></span></a>
      <button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(([href, label, cls]) => `<a href="${href}"${cls ? ` class="${cls}"` : ''}${href === here ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
      </nav></div>`;
    const btn = head.querySelector('.menu-btn');
    const nav = head.querySelector('.nav');
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  const foot = document.getElementById('site-foot');
  if (foot) {
    foot.className = 'site-foot';
    foot.innerHTML = `<div class="foot-grid">
      <div><h3>Friends of the Chessie Trail</h3>
        <p>Volunteers caring for the seven-mile Chessie Nature Trail along the Maury River. The trail is owned by Virginia Military Institute.</p></div>
      <div><h3>Visit</h3><ul>
        <li>Open dawn to dusk, 365 days a year</li>
        <li>Hikers, bikers and runners welcome</li>
        <li><a href="explore.html">Trail stops and features</a></li></ul></div>
      <div><h3>Stay in touch</h3><ul>
        <li><a href="mailto:chessietrail@gmail.com">chessietrail@gmail.com</a></li>
        <li><a href="https://www.facebook.com/Friends-of-the-Chessie-Trail-863643393693594/">Facebook</a></li>
        <li><a href="https://www.instagram.com/chessietrail">Instagram @chessietrail</a></li></ul></div>
      <div><h3>Support the trail</h3>
        <p>Memberships and donations pay for trail improvements.</p>
        <a class="btn sun" href="membership.html">Become a member</a></div>
    </div>
    <div class="foot-base">© ${new Date().getFullYear()} Friends of the Chessie Trail · 501(c)(3) nonprofit</div>`;
  }
}
