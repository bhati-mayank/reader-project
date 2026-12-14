(() => {
  const nav = document.querySelector('.site-nav, .author-nav');
  const links = nav?.querySelector('.nav-links');
  if (links && !links.querySelector('a[href="/reading"]')) {
    const link = document.createElement('a');
    link.href = '/reading'; link.textContent = 'Reading';
    const tbr = links.querySelector('a[href="/tbr"]');
    if (tbr) tbr.before(link); else links.append(link);
  }
  const login = nav?.querySelector('a[href="/login"]');
  const signup = nav?.querySelector('a[href="/signup"]');
  if (!login || !signup) return;
  async function refresh() {
    try {
      const response = await fetch('/api/me', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      const { loggedIn } = await response.json();
      signup.style.display = loggedIn ? 'none' : '';
      login.textContent = loggedIn ? 'Log out' : 'Log in';
      login.href = loggedIn ? '/' : '/login';
      login.onclick = loggedIn ? async event => {
        event.preventDefault();
        if (login.getAttribute('aria-disabled') === 'true') return;
        login.setAttribute('aria-disabled', 'true');
        try {
          const result = await fetch('/api/logout', { method: 'POST' });
          if (!result.ok) throw new Error('Logout failed');
          location.assign('/');
        } catch {
          let error = nav.querySelector('[role="alert"]');
          if (!error) { error = document.createElement('p'); error.setAttribute('role', 'alert'); nav.append(error); }
          error.textContent = 'Could not log out. Check your connection and try again.';
        } finally { login.removeAttribute('aria-disabled'); }
      } : null;
    } catch { /* Preserve navigation when account status cannot be checked. */ }
  }
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  refresh();
})();
