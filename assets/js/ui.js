/* ============================================================================
   CHAI & CHECKMATE — Shared UI Shell (Navbar, Footer, Toasts, Modals, Sync)
   ============================================================================ */

(function () {
  const NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'index.html' },
    { id: 'rankings', label: 'Rankings', href: 'rankings.html' },
    { id: 'tournaments', label: 'Tournaments', href: 'tournaments.html' },
    { id: 'puzzles', label: 'Puzzles', href: 'puzzles.html' },
    { id: 'courses', label: 'Courses', href: 'courses.html' },
    { id: 'bot', label: 'Club Bot', href: 'bot.html' },
    { id: 'community', label: 'About', href: 'community.html' },
    { id: 'media-contact', label: 'Media', href: 'media-contact.html' }
  ];

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso + (iso.length === 10 ? 'T12:00:00' : ''));
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch (_) {
      return iso;
    }
  }

  function initials(name) {
    const clean = String(name || 'CC').replace(/\(.*?\)/g, '').trim();
    const parts = clean.split(/[\s_-]+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function toast(msg, duration = 3400) {
    let container = document.getElementById('cc-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'cc-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, duration);
  }

  function openModal(html, maxWidth) {
    let backdrop = document.getElementById('cc-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'cc-modal-backdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `<div class="modal" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Close modal">&times;</button><div id="cc-modal-body"></div></div>`;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
      });
      backdrop.querySelector('.modal-close').addEventListener('click', closeModal);
      document.body.appendChild(backdrop);
    }
    const modal = backdrop.querySelector('.modal');
    modal.style.maxWidth = maxWidth || '680px';
    backdrop.querySelector('#cc-modal-body').innerHTML = html;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const backdrop = document.getElementById('cc-modal-backdrop');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function openSettingsModal() {
    const canEdit = window.CCAuth && window.CCAuth.canManageUsers();
    const st = window.CCData.getState();
    const isLive = st.meta.dataMode === 'live';
    const lastSync = st.meta.lastSyncedAt ? new Date(st.meta.lastSyncedAt).toLocaleString() : 'Never';
    if (!canEdit) {
      openModal(`
        <span class="eyebrow amber">Restricted Settings</span>
        <h2 class="mt-2" style="font-size:1.65rem;">Co-Founder &amp; Senior Moderator Only</h2>
        <p class="text-muted mt-2" style="font-size:0.93rem;">
          Only <strong>Co-Founders</strong> and <strong>Senior Moderators</strong> can modify the official club links, contact email, Discord/Instagram/WhatsApp URLs, or Chess.com club sync settings.
        </p>
        <div class="card mt-3" style="padding:16px; background:var(--cream-50); display:grid; gap:8px; font-size:0.86rem; overflow-wrap:anywhere;">
          <div><strong>Chess.com Club:</strong> <a href="https://www.chess.com/club/chai-and-checkmate" target="_blank" rel="noopener" class="text-teal">chess.com/club/chai-and-checkmate</a></div>
          <div><strong>Email:</strong> <span class="mono">${escapeHtml(st.contact.email)}</span></div>
          <div><strong>Reddit:</strong> <a href="${escapeHtml(st.contact.reddit)}" target="_blank" rel="noopener" class="text-teal">r/chaiandcheckmate</a></div>
        </div>
        <div class="flex-wrap mt-4" style="justify-content:flex-end; gap:8px;">
          <button type="button" id="ro-signin-btn" class="btn btn-primary btn-sm">Sign In as Staff</button>
        </div>
      `, '520px');
      const sb = document.getElementById('ro-signin-btn');
      if (sb) sb.addEventListener('click', () => openAuthModal('signin'));
      return;
    }

    openModal(`
      <span class="eyebrow ${isLive ? '' : 'amber'}">${isLive ? '● Live Chess.com Sync Active' : 'Official Club Settings'}</span>
      <h2 class="mt-2" style="font-size:1.75rem;">Club Data &amp; Official Links</h2>
      <p class="text-muted mt-1" style="font-size:0.9rem;">
        Accessible only to <strong>Co-Founders</strong> and <strong>Senior Moderators</strong>.
      </p>

      <div class="card mt-3" style="background:var(--cream-50); padding:18px;">
        <h3 style="font-size:1.05rem;">1. Live Chess.com Club Ratings</h3>
        <div class="form-group mt-2">
          <label class="form-label" for="sync-slug-input">Chess.com Club URL or Slug</label>
          <input id="sync-slug-input" class="input" placeholder="chai-and-checkmate" value="${escapeHtml(st.meta.chessComClubSlug)}" />
          <small class="text-muted">Status: <strong>${escapeHtml(st.meta.dataMode.toUpperCase())}</strong> • Last synced: ${escapeHtml(lastSync)}</small>
        </div>
        <div id="sync-status" class="text-teal" style="font-size:0.85rem; font-weight:700; min-height:20px;"></div>
        <div class="flex-wrap mt-2">
          <button id="btn-run-sync" class="btn btn-teal btn-sm">Fetch Live Ratings</button>
          <button id="btn-reset-data" class="btn btn-ghost btn-sm">Reset Local Overrides</button>
        </div>
      </div>

      <div class="card mt-3" style="background:var(--cream-50); padding:18px;">
        <h3 style="font-size:1.05rem;">2. Official Contact &amp; Social Links</h3>
        <div class="form-group mt-2">
          <label class="form-label" for="cfg-email">Club Contact Email</label>
          <input id="cfg-email" class="input" placeholder="chai.n.checkmate@gmail.com" value="${escapeHtml(st.contact.email || '')}" />
        </div>
        <div class="form-group">
          <label class="form-label" for="cfg-whatsapp">WhatsApp Invite URL</label>
          <input id="cfg-whatsapp" class="input" placeholder="https://chat.whatsapp.com/..." value="${escapeHtml(st.contact.whatsappUrl || '')}" />
        </div>
        <div class="grid-2" style="gap:10px;">
          <div class="form-group">
            <label class="form-label" for="cfg-insta">Instagram URL</label>
            <input id="cfg-insta" class="input" placeholder="https://instagram.com/..." value="${escapeHtml(st.contact.instagramUrl || '')}" />
          </div>
          <div class="form-group">
            <label class="form-label" for="cfg-discord">Discord URL</label>
            <input id="cfg-discord" class="input" placeholder="https://discord.gg/..." value="${escapeHtml(st.contact.discordUrl || '')}" />
          </div>
        </div>
        <div class="form-group">
          <label class="form-label" for="cfg-reddit">Reddit URL</label>
          <input id="cfg-reddit" class="input" placeholder="https://www.reddit.com/r/chaiandcheckmate/..." value="${escapeHtml(st.contact.reddit || '')}" />
        </div>
        <button id="btn-save-links" class="btn btn-primary btn-sm">Save Official Links</button>
      </div>

      <div class="flex-between mt-3" style="font-size:0.82rem; color:var(--ink-muted);">
        <span>Changes sync across devices via Supabase.</span>
        <button id="btn-export-json" class="btn btn-outline btn-sm">Export JSON</button>
      </div>
    `, '620px');

    document.getElementById('btn-run-sync').addEventListener('click', async () => {
      const slug = document.getElementById('sync-slug-input').value.trim();
      const status = document.getElementById('sync-status');
      const btn = document.getElementById('btn-run-sync');
      btn.disabled = true;
      btn.textContent = 'Syncing...';
      try {
        const players = await window.CCData.syncFromChessCom(slug, {
          onProgress: (txt) => { status.textContent = txt; }
        });
        status.textContent = `Synced ${players.length} players from Chess.com!`;
        toast(`Live sync complete: ${players.length} players loaded.`);
        updateNavStatusDot();
        setTimeout(closeModal, 900);
      } catch (err) {
        status.style.color = 'var(--danger)';
        status.textContent = err.message || 'Sync failed.';
      } finally {
        btn.disabled = false;
        btn.textContent = 'Fetch Live Ratings';
      }
    });

    document.getElementById('btn-save-links').addEventListener('click', () => {
      const cur = window.CCData.getState();
      const email = document.getElementById('cfg-email').value.trim();
      const wa = document.getElementById('cfg-whatsapp').value.trim();
      const ig = document.getElementById('cfg-insta').value.trim();
      const dc = document.getElementById('cfg-discord').value.trim();
      const rd = document.getElementById('cfg-reddit').value.trim();
      const updatedMedia = cur.media.map(m => {
        if (m.platform === 'WhatsApp Community' && wa) return Object.assign({}, m, { url: wa });
        if (m.platform === 'Instagram' && ig) return Object.assign({}, m, { url: ig });
        if (m.platform === 'Discord Server' && dc) return Object.assign({}, m, { url: dc });
        if (m.platform === 'Reddit Community' && rd) return Object.assign({}, m, { url: rd });
        return m;
      });
      window.CCData.saveOverrides({
        contact: Object.assign({}, cur.contact, {
          email: email || cur.contact.email,
          whatsappUrl: wa || cur.contact.whatsappUrl,
          instagramUrl: ig || cur.contact.instagramUrl,
          discordUrl: dc || cur.contact.discordUrl,
          reddit: rd || cur.contact.reddit
        }),
        media: updatedMedia
      });
      toast('Official club links saved!');
      closeModal();
    });

    document.getElementById('btn-reset-data').addEventListener('click', () => {
      window.CCData.resetOverrides();
      updateNavStatusDot();
      toast('Reset to clean default club data.');
      closeModal();
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(window.CCData.getState(), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'chai-and-checkmate-data.json';
      a.click();
      URL.revokeObjectURL(a.href);
      toast('Exported club data JSON.');
    });
  }

  function updateNavStatusDot() {
    const dot = document.getElementById('nav-status-dot');
    const lbl = document.getElementById('nav-sync-label');
    if (!dot || !lbl) return;
    const isLive = window.CCData.getState().meta.dataMode === 'live';
    dot.classList.toggle('live', isLive);
    lbl.textContent = isLive ? 'Live Sync' : 'Sync / Data';
  }

  function getActiveUser() {
    return window.CCAuth ? window.CCAuth.getCurrentUser() : null;
  }

  function renderAuthButtonHtml() {
    const u = getActiveUser();
    if (u) {
      const shortName = escapeHtml(u.displayName.split(' ')[0].slice(0, 12));
      return `<a href="account.html" id="nav-auth-btn" class="nav-auth-btn signed-in" title="${escapeHtml(u.email)} (${escapeHtml(window.CCAuth.getRoleMeta(u.role).label)})">
        <span>●</span><span>${shortName}</span>
      </a>`;
    }
    return `<button type="button" id="nav-auth-btn" class="nav-auth-btn">Sign In</button>`;
  }

  function openAuthModal(initialMode = 'signin') {
    if (!window.CCAuth) {
      window.location.href = 'account.html';
      return;
    }
    let mode = initialMode; // 'signin' | 'signup' | 'forgot' | 'otp' | 'newpw'
    let otpInfo = null;
    let otpError = '';

    function renderStep() {
      if (mode === 'signin' || mode === 'signup') {
        const isUp = mode === 'signup';
        openModal(`
          <div style="text-align:center;">
            <img src="assets/images/logo.png" alt="Chai & Checkmate" style="width:58px; height:58px; margin:0 auto 10px; border-radius:50%;" />
            <span class="eyebrow">${isUp ? 'Join Chai & Checkmate' : 'Account Access'}</span>
            <h2 class="mt-2" style="font-size:1.75rem;">${isUp ? 'Create Member Account' : 'Sign In to Your Account'}</h2>
            <p class="text-muted mt-1" style="font-size:0.88rem;">Email &amp; password only — protected with 6-digit Email OTP verification.</p>
          </div>
          <div class="pill-tabs mt-3" style="display:flex; justify-content:center; width:100%;">
            <button type="button" class="pill-tab ${!isUp ? 'active' : ''}" id="am-tab-in" style="flex:1;">Sign In</button>
            <button type="button" class="pill-tab ${isUp ? 'active' : ''}" id="am-tab-up" style="flex:1;">Create Account</button>
          </div>
          <form id="am-form" class="mt-3">
            <div class="form-group">
              <label class="form-label" for="am-email">Email Address</label>
              <input id="am-email" type="email" class="input" required placeholder="you@example.com" autocomplete="email" />
            </div>
            <div class="form-group">
              <div class="flex-between">
                <label class="form-label" for="am-pw">Password</label>
                ${!isUp ? `<button type="button" id="am-forgot-link" style="font-size:0.8rem; color:var(--teal-700); font-weight:700; text-decoration:underline;">Forgot Password?</button>` : ''}
              </div>
              <input id="am-pw" type="password" class="input" required minlength="${isUp ? 8 : 1}" placeholder="${isUp ? 'At least 8 characters' : 'Enter your password'}" autocomplete="${isUp ? 'new-password' : 'current-password'}" />
            </div>
            <div id="am-err" style="color:var(--danger); font-size:0.85rem; font-weight:700; min-height:20px; margin-bottom:6px;"></div>
            <button type="submit" id="am-submit" class="btn btn-primary" style="width:100%;">
              ${isUp ? 'Continue &amp; Send Email OTP →' : 'Verify &amp; Send Email OTP →'}
            </button>
          </form>
          <div style="text-align:center; font-size:0.76rem; color:var(--ink-muted); margin-top:12px;">
            Access tiers: <strong>Co-Founder</strong> • <strong>Senior Mod</strong> • <strong>Moderator</strong> • <strong>Collaborator</strong> • <strong>Member</strong>
          </div>
        `, '460px');

        document.getElementById('am-tab-in').addEventListener('click', () => { mode = 'signin'; renderStep(); });
        document.getElementById('am-tab-up').addEventListener('click', () => { mode = 'signup'; renderStep(); });
        const forgotLink = document.getElementById('am-forgot-link');
        if (forgotLink) forgotLink.addEventListener('click', () => { mode = 'forgot'; renderStep(); });

        document.getElementById('am-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('am-email').value.trim();
          const pw = document.getElementById('am-pw').value;
          const errEl = document.getElementById('am-err');
          const btn = document.getElementById('am-submit');
          errEl.textContent = '';
          btn.disabled = true;
          btn.textContent = 'Sending OTP...';
          try {
            otpInfo = isUp ? await window.CCAuth.startSignUp(email, pw) : await window.CCAuth.startSignIn(email, pw);
            otpError = '';
            mode = 'otp';
            renderStep();
          } catch (err) {
            errEl.textContent = err.message || 'Authentication failed.';
            btn.disabled = false;
            btn.textContent = isUp ? 'Continue & Send Email OTP →' : 'Verify & Send Email OTP →';
          }
        });
        return;
      }

      if (mode === 'forgot') {
        openModal(`
          <span class="eyebrow amber">Password Recovery</span>
          <h2 class="mt-2" style="font-size:1.7rem;">Forgot Password?</h2>
          <p class="text-muted mt-1" style="font-size:0.9rem;">Enter your account email and we will send a 6-digit OTP verification code so you can set a new password.</p>
          <form id="am-forgot-form" class="mt-3">
            <div class="form-group">
              <label class="form-label" for="am-f-email">Account Email</label>
              <input id="am-f-email" type="email" class="input" required placeholder="you@example.com" />
            </div>
            <div id="am-f-err" style="color:var(--danger); font-size:0.85rem; font-weight:700; min-height:20px; margin-bottom:6px;"></div>
            <button type="submit" id="am-f-btn" class="btn btn-amber" style="width:100%;">Send Recovery OTP →</button>
          </form>
          <button type="button" id="am-back-signin" class="btn btn-ghost btn-sm mt-3" style="width:100%;">← Back to Sign In</button>
        `, '440px');
        document.getElementById('am-back-signin').addEventListener('click', () => { mode = 'signin'; renderStep(); });
        document.getElementById('am-forgot-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const email = document.getElementById('am-f-email').value.trim();
          const errEl = document.getElementById('am-f-err');
          const btn = document.getElementById('am-f-btn');
          errEl.textContent = '';
          btn.disabled = true;
          try {
            otpInfo = await window.CCAuth.startForgotPassword(email);
            otpError = '';
            mode = 'otp';
            renderStep();
          } catch (err) {
            errEl.textContent = err.message;
            btn.disabled = false;
          }
        });
        return;
      }

      if (mode === 'otp' && otpInfo) {
        const d = otpInfo.delivery || {};
        openModal(`
          <span class="eyebrow">Email OTP Verification</span>
          <h2 class="mt-2" style="font-size:1.7rem;">Enter 6-Digit Code</h2>
          <p class="text-muted mt-1" style="font-size:0.9rem;">We generated a one-time code for <strong>${escapeHtml(otpInfo.email)}</strong>. It expires in 5 minutes.</p>
          ${d.demoCode ? `
            <div class="otp-demo-banner mt-3">
              <strong>Demo / Local Preview Mode:</strong> No live email SMTP/API is connected yet, so your verification code is
              <span class="mono" style="font-size:1.05rem; font-weight:800; color:var(--espresso-950); background:var(--cream-50); padding:2px 8px; border-radius:6px; border:1px solid var(--amber-500);">${escapeHtml(d.demoCode)}</span>.
              <div style="font-size:0.75rem; margin-top:4px; color:var(--ink-secondary);">Co-Founders can connect EmailJS or a Vercel API endpoint inside Account → Email OTP Settings.</div>
            </div>
          ` : `
            <div class="otp-demo-banner mt-3" style="background:var(--success-bg); border-color:var(--teal-500); color:var(--teal-700);">
              <strong>✔ OTP Sent!</strong> Check your inbox (and spam folder) for your 6-digit verification code.
            </div>
          `}
          <form id="am-otp-form" class="mt-2">
            <div class="form-group">
              <label class="form-label" for="am-otp-code">6-Digit OTP Code</label>
              <input id="am-otp-code" class="input otp-input" inputmode="numeric" maxlength="6" pattern="\\d{6}" required placeholder="••••••" autocomplete="one-time-code" />
            </div>
            <div id="am-otp-err" style="color:var(--danger); font-size:0.85rem; font-weight:700; min-height:20px; margin-bottom:6px;">${escapeHtml(otpError)}</div>
            <button type="submit" class="btn btn-teal" style="width:100%;">Verify Code</button>
          </form>
          <div class="flex-between mt-3">
            <button type="button" id="am-otp-resend" class="btn btn-ghost btn-sm">Resend OTP</button>
            <button type="button" id="am-otp-cancel" class="btn btn-ghost btn-sm">Cancel</button>
          </div>
        `, '460px');

        document.getElementById('am-otp-code').focus();
        document.getElementById('am-otp-resend').addEventListener('click', async () => {
          try {
            otpInfo = await window.CCAuth.resendOTP();
            otpError = '';
            toast('New 6-digit OTP issued!');
            renderStep();
          } catch (err) {
            document.getElementById('am-otp-err').textContent = err.message;
          }
        });
        document.getElementById('am-otp-cancel').addEventListener('click', closeModal);
        document.getElementById('am-otp-form').addEventListener('submit', (e) => {
          e.preventDefault();
          const code = document.getElementById('am-otp-code').value.trim();
          try {
            const res = window.CCAuth.verifyOTP(code);
            if (res.purpose === 'reset') {
              mode = 'newpw';
              renderStep();
            } else {
              closeModal();
              toast(`Welcome, ${res.user.displayName} (${window.CCAuth.getRoleMeta(res.user.role).label})!`);
            }
          } catch (err) {
            document.getElementById('am-otp-err').textContent = err.message;
          }
        });
        return;
      }

      if (mode === 'newpw') {
        openModal(`
          <span class="eyebrow">OTP Verified</span>
          <h2 class="mt-2" style="font-size:1.7rem;">Set a New Password</h2>
          <form id="am-newpw-form" class="mt-3">
            <div class="form-group">
              <label class="form-label" for="am-np1">New Password (min 8 chars)</label>
              <input id="am-np1" type="password" class="input" required minlength="8" autocomplete="new-password" />
            </div>
            <div class="form-group">
              <label class="form-label" for="am-np2">Confirm New Password</label>
              <input id="am-np2" type="password" class="input" required minlength="8" autocomplete="new-password" />
            </div>
            <div id="am-np-err" style="color:var(--danger); font-size:0.85rem; font-weight:700; min-height:20px; margin-bottom:6px;"></div>
            <button type="submit" class="btn btn-primary" style="width:100%;">Update Password &amp; Sign In</button>
          </form>
        `, '440px');
        document.getElementById('am-newpw-form').addEventListener('submit', async (e) => {
          e.preventDefault();
          const p1 = document.getElementById('am-np1').value;
          const p2 = document.getElementById('am-np2').value;
          const errEl = document.getElementById('am-np-err');
          if (p1 !== p2) { errEl.textContent = 'Passwords do not match.'; return; }
          try {
            const u = await window.CCAuth.completePasswordReset(p1);
            closeModal();
            toast(`Password updated! Signed in as ${u.displayName}.`);
          } catch (err) {
            errEl.textContent = err.message;
          }
        });
      }
    }

    renderStep();
  }

  function renderNavbar(activeId) {
    const header = document.getElementById('site-header');
    if (!header) return;
    const isLive = window.CCData.getState().meta.dataMode === 'live';

    const linksHtml = NAV_ITEMS.map(item =>
      `<li><a href="${item.href}" class="${item.id === activeId ? 'active' : ''}">${item.label}</a></li>`
    ).join('');

    header.className = 'site-header';
    header.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand-link" aria-label="Chai and Checkmate Home">
          <img src="assets/images/logo.png" alt="Chai and Checkmate Emblem" class="brand-logo" />
          <div class="brand-text">
            <span class="brand-name">Chai &amp; Checkmate</span>
            <span class="brand-sub">Pakistani Chess Club</span>
          </div>
        </a>
        <nav aria-label="Primary navigation">
          <ul class="nav-links">${linksHtml}</ul>
        </nav>
        <div class="nav-actions">
          <button id="open-sync-btn" class="nav-sync-btn" type="button" title="Configure live Chess.com club sync & contact links">
            <span id="nav-status-dot" class="status-dot ${isLive ? 'live' : ''}"></span>
            <span id="nav-sync-label" class="sync-label">${isLive ? 'Live Sync' : 'Sync'}</span>
          </button>
          ${renderAuthButtonHtml()}
          <button id="mobile-menu-toggle" class="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    let drawer = document.getElementById('mobile-drawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'mobile-drawer';
      drawer.className = 'mobile-drawer';
      header.after(drawer);
    }
    const u = getActiveUser();
    drawer.innerHTML = `
      <ul>${NAV_ITEMS.map(item =>
        `<li><a href="${item.href}" class="${item.id === activeId ? 'active' : ''}">${item.label}<span>→</span></a></li>`
      ).join('')}
      <li><a href="account.html" class="${activeId === 'account' ? 'active' : ''}">${u ? 'My Account (' + escapeHtml(u.displayName) + ')' : 'Account & Sign In'}<span>→</span></a></li>
      </ul>
      <div class="grid-2" style="gap:8px;">
        <button id="mobile-sync-btn" class="btn btn-teal btn-sm" style="width:100%;">Chess.com Sync</button>
        <button id="mobile-auth-btn" class="btn btn-primary btn-sm" style="width:100%;">${u ? 'Open Profile' : 'Sign In'}</button>
      </div>
    `;

    const toggle = document.getElementById('mobile-menu-toggle');
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.getElementById('open-sync-btn').addEventListener('click', openSettingsModal);
    document.getElementById('mobile-sync-btn').addEventListener('click', () => {
      drawer.classList.remove('open');
      openSettingsModal();
    });
    const navAuthBtn = document.getElementById('nav-auth-btn');
    if (navAuthBtn && navAuthBtn.tagName === 'BUTTON') {
      navAuthBtn.addEventListener('click', () => openAuthModal('signin'));
    }
    document.getElementById('mobile-auth-btn').addEventListener('click', () => {
      drawer.classList.remove('open');
      if (getActiveUser()) window.location.href = 'account.html';
      else openAuthModal('signin');
    });
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">
              <img src="assets/images/logo.png" alt="Chai and Checkmate Logo" />
              <div>
                <div style="font-family:var(--font-display); font-size:1.35rem; font-weight:800; color:var(--cream-200);">Chai &amp; Checkmate</div>
                <div style="font-size:0.74rem; letter-spacing:0.14em; text-transform:uppercase; color:var(--teal-300); font-weight:700;">Pakistani Chess Club</div>
              </div>
            </div>
            <p style="font-size:0.9rem; color:var(--ink-on-dark-muted); max-width:340px;">
              Virtual Pakistani chess community welcoming players from 100 to 2400+ Elo — nightly tournaments, mentoring, rating-tier chats, puzzles, and MOD-built bots over a warm cup of chai.
            </p>
          </div>
          <div>
            <h4>Compete</h4>
            <ul class="footer-links">
              <li><a href="rankings.html">Live Rankings</a></li>
              <li><a href="tournaments.html">Tournaments &amp; Results</a></li>
              <li><a href="tournaments.html#podium">Monthly Podium</a></li>
              <li><a href="bot.html">Play DIESEL (Club Bot)</a></li>
            </ul>
          </div>
          <div>
            <h4>Learn &amp; Club</h4>
            <ul class="footer-links">
              <li><a href="puzzles.html">Chess Puzzles Arena</a></li>
              <li><a href="courses.html">Chess Courses</a></li>
              <li><a href="community.html">About the Community</a></li>
              <li><a href="account.html">Account &amp; Sign In</a></li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul class="footer-links">
              <li><a href="https://www.chess.com/club/chai-and-checkmate" target="_blank" rel="noopener">Chess.com Club ↗</a></li>
              <li><a href="https://www.reddit.com/r/chaiandcheckmate/s/T2rALavDid" target="_blank" rel="noopener">r/chaiandcheckmate ↗</a></li>
              <li><a href="media-contact.html">Media &amp; Brand Kit</a></li>
              <li><a href="media-contact.html#contact-form">Contact &amp; Join</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Chai &amp; Checkmate — Pakistani Chess Club.</span>
          <span>Co-Founded by <strong style="color:var(--amber-300);">xCr3p</strong> &amp; <strong style="color:var(--amber-300);">Venom</strong> • Built with chai &amp; clean tactics ☕♟️</span>
        </div>
      </div>
    `;
  }

  function renderDataNotice(containerEl) {
    if (!containerEl) return;
    const st = window.CCData.getState();
    if (st.meta.dataMode === 'live') {
      containerEl.innerHTML = `
        <div class="data-notice is-live">
          <span><strong>● Live Chess.com Sync:</strong> Showing live ratings pulled from club <span class="code-pill">${escapeHtml(st.meta.chessComClubSlug)}</span>.</span>
          <button class="btn btn-teal btn-sm" id="notice-sync-trigger">Manage Sync</button>
        </div>
      `;
    } else {
      containerEl.innerHTML = `
        <div class="data-notice is-live">
          <span><strong>Official Club Data Mode:</strong> Connect your Chess.com club slug for automatic live rating sync, or sign in as Staff to add players &amp; tournaments manually.</span>
          <button class="btn btn-teal btn-sm" id="notice-sync-trigger">Connect Chess.com Sync</button>
        </div>
      `;
    }
    const btn = containerEl.querySelector('#notice-sync-trigger');
    if (btn) btn.addEventListener('click', openSettingsModal);
  }

  function renderPodiumCards(targetEl, topList) {
    if (!targetEl) return;
    const podium = topList.slice(0, 3);
    if (!podium.length) {
      targetEl.innerHTML = `
        <div class="card-dark" style="grid-column:1 / -1; text-align:center; padding:34px;">
          <div style="font-size:2rem;">🏆</div>
          <h3 class="mt-2" style="font-size:1.35rem; color:var(--cream-200);">Monthly Podium Ready for Results</h3>
          <p style="color:var(--ink-on-dark-muted); max-width:520px; margin:8px auto 0; font-size:0.92rem;">
            No completed tournament results have been posted yet. Once a Co-Founder, Senior Moderator, or Moderator records results in <a href="tournaments.html" style="color:var(--amber-300); text-decoration:underline;">Tournaments</a>, the Top 3 overall players across Bullet, Blitz, Rapid, and Freestyle will appear here automatically.
          </p>
        </div>
      `;
      return;
    }
    const labels = ['Champion', 'Runner-Up', '3rd Place'];
    targetEl.innerHTML = podium.map((p, idx) => {
      const place = idx + 1;
      const crown = place === 1 ? '♔' : place === 2 ? '♕' : '♖';
      return `
        <article class="podium-card place-${place}">
          <div class="podium-crown" title="#${place} Overall">${crown}</div>
          <div class="podium-avatar">${escapeHtml(initials(p.displayName))}</div>
          <div class="podium-label">#${place} • ${labels[idx]}</div>
          <h3 class="podium-name">${escapeHtml(p.displayName.replace(' (Sample)', ''))}</h3>
          <div style="font-size:0.78rem; color:var(--ink-on-dark-muted);">${escapeHtml(p.city)} • ${p.wins} win${p.wins === 1 ? '' : 's'} in ${p.eventsPlayed} events</div>
          <div class="podium-points">${p.totalPoints}</div>
          <div class="podium-label">Combined Podium Pts</div>
          <div class="podium-breakdown" aria-label="Points by format">
            <div class="podium-cat"><span>Bullet</span><strong>${p.breakdown.bullet}</strong></div>
            <div class="podium-cat"><span>Blitz</span><strong>${p.breakdown.blitz}</strong></div>
            <div class="podium-cat"><span>Rapid</span><strong>${p.breakdown.rapid}</strong></div>
            <div class="podium-cat"><span>960</span><strong>${p.breakdown.freestyle}</strong></div>
          </div>
        </article>
      `;
    }).join('');
  }

  function initShell(activeId) {
    renderNavbar(activeId);
    renderFooter();
    window.addEventListener('cc:auth-changed', () => renderNavbar(activeId));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  window.CCUI = {
    initShell,
    escapeHtml,
    formatDate,
    initials,
    toast,
    openModal,
    closeModal,
    openSettingsModal,
    openAuthModal,
    renderDataNotice,
    renderPodiumCards
  };
})();
