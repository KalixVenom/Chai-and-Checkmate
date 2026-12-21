/* ============================================================================
   CHAI & CHECKMATE — Accounts, 4-Role Access Control, Email OTP & Chess.com Sync
   ----------------------------------------------------------------------------
   ROLES (4 Categories):
     1. co-founder   — Full unrestricted access: create/remove any account,
                       manage roles, reset passwords, configure OTP email,
                       and add/edit/delete rankings, tournaments, puzzles, courses.
     2. moderator    — Manage rankings, tournaments & results, puzzles, courses.
     3. collaborator — Contribute/manage courses & submit club puzzles.
     4. member       — Profile settings, Chess.com identity sync, puzzle/course
                       progress tracking.

   AUTHENTICATION FLOW:
     • Sign In: Email + Password → 6-digit Email OTP verification (5 min TTL)
     • Sign Up: Email + Password (assigns "member" role by default) → Email OTP
     • Forgot Password: Email → 6-digit Email OTP → Set new password
     • Passwords stored as salted SHA-256 digests (never plaintext).

   EMAIL OTP DELIVERY:
     • Configure a real provider (custom Vercel API endpoint, EmailJS, or
       webhook) inside Co-Founder Settings → Email OTP Delivery.
     • When no external email API is configured (local preview / static mode),
       a clearly marked "Demo OTP Preview" displays the 6-digit code inside
       the modal so you can verify and test immediately.
   ============================================================================ */

(function () {
  const USERS_KEY = 'cc_auth_users_v1';
  const SESSION_KEY = 'cc_auth_session_v1';
  const EMAIL_CFG_KEY = 'cc_email_otp_cfg_v2';
  const OTP_TTL_MS = 5 * 60 * 1000;

  const ROLE_META = {
    'co-founder': { label: 'Co-Founder', badge: 'badge-espresso', rank: 5, desc: 'Unrestricted access: manage all accounts (including Senior Mods & Co-Founders), roles, OTP email, rankings, tournaments, puzzles & courses.' },
    'senior-moderator': { label: 'Senior Moderator', badge: 'badge-teal', rank: 4, desc: 'Full Moderator powers plus create, promote/demote, reset passwords & remove Moderator, Collaborator, and Member accounts.' },
    'moderator': { label: 'Moderator', badge: 'badge-teal', rank: 3, desc: 'Can manually add, edit & delete rankings, tournaments, results, puzzles & courses.' },
    'collaborator': { label: 'Collaborator', badge: 'badge-amber', rank: 2, desc: 'Can contribute chess courses, lessons & puzzle proposals with the club team.' },
    'member': { label: 'Member', badge: 'badge-sample', rank: 1, desc: 'Personal profile, Chess.com identity sync, puzzle streaks & course progress.' }
  };

  const SENIOR_MOD_MANAGEABLE_ROLES = ['moderator', 'collaborator', 'member'];

  // Pre-seeded Co-Founder accounts (salted SHA-256 hashes only — no plaintext passwords!)
  const DEFAULT_USERS = [
    {
      id: 'cf-1',
      email: 'mhuzaifa.farooq@outlook.com',
      displayName: 'Co-Founder (Huzaifa)',
      role: 'co-founder',
      salt: 'ddf761aff691317074822e45a141beac',
      passwordHash: '10f0d9cc3a93687e194734f3b37ff2b77271a5fc334e86c02a5105314fdf4e08',
      verified: true,
      createdAt: '2026-12-20T00:00:00Z',
      city: 'Pakistan',
      bio: 'Co-Founder of Chai & Checkmate — Pakistani Chess Club.',
      chessCom: { username: '', avatar: '', country: '', title: '', verifiedAt: null, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 0 },
      completedLessons: {}
    },
    {
      id: 'cf-2',
      email: 'popcornbutterfly27@gmail.com',
      displayName: 'Co-Founder',
      role: 'co-founder',
      salt: '7cf75b07f06e3998a283c8b18d3f3ca8',
      passwordHash: 'caea30f684422878f4537afe4524f6912218f60319699cc10111c4d7ae75d4ee',
      verified: true,
      createdAt: '2026-12-20T00:00:00Z',
      city: 'Pakistan',
      bio: 'Co-Founder of Chai & Checkmate — Pakistani Chess Club.',
      chessCom: { username: '', avatar: '', country: '', title: '', verifiedAt: null, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 0 },
      completedLessons: {}
    }
  ];

  // In-memory pending OTP challenge (cleared on refresh or completion)
  let pendingOTP = null;

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function randomHex(bytes) {
    const arr = new Uint8Array(bytes);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function generateOTPCode() {
    const arr = new Uint32Array(1);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
      return String(100000 + (arr[0] % 900000));
    }
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  async function hashPassword(password, salt) {
    const text = `${salt}:${password}`;
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(text);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    // Minimal fallback only for non-secure contexts without crypto.subtle
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fb-' + (h >>> 0).toString(16).padStart(8, '0');
  }

  function loadUsers() {
    let users = null;
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (raw) users = JSON.parse(raw);
    } catch (_) {}
    if (!Array.isArray(users) || !users.length) {
      users = clone(DEFAULT_USERS);
      saveUsers(users);
      return users;
    }
    // Ensure seeded Co-Founder accounts always exist even after partial edits
    let changed = false;
    DEFAULT_USERS.forEach(seed => {
      if (!users.some(u => normalizeEmail(u.email) === normalizeEmail(seed.email))) {
        users.unshift(clone(seed));
        changed = true;
      }
    });
    if (changed) saveUsers(users);
    return users;
  }

  function saveUsers(users) {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch (_) {}
  }

  // ---- Supabase Cloud Sync Helpers (cc_users) ----
  function rowToUser(row) {
    return {
      id: row.id,
      email: normalizeEmail(row.email),
      displayName: row.display_name || normalizeEmail(row.email).split('@')[0],
      role: ROLE_META[row.role] ? row.role : 'member',
      salt: row.salt,
      passwordHash: row.password_hash,
      verified: row.verified !== false,
      createdAt: row.created_at || new Date().toISOString(),
      city: row.city || 'Pakistan',
      bio: row.bio || '',
      chessCom: Object.assign({ username: '', avatar: '', country: '', title: '', verifiedAt: null, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 0 }, row.chess_com || {}),
      completedLessons: Object.assign({}, row.completed_lessons || {})
    };
  }

  function userToRow(u) {
    return {
      id: u.id,
      email: normalizeEmail(u.email),
      display_name: u.displayName || normalizeEmail(u.email).split('@')[0],
      role: ROLE_META[u.role] ? u.role : 'member',
      salt: u.salt,
      password_hash: u.passwordHash,
      verified: u.verified !== false,
      city: u.city || 'Pakistan',
      bio: u.bio || '',
      chess_com: u.chessCom || {},
      completed_lessons: u.completedLessons || {},
      created_at: u.createdAt || new Date().toISOString()
    };
  }

  let cloudSyncReady = false;
  async function syncUsersFromCloud(opts = {}) {
    if (!window.CCSupabase || !window.CCSupabase.isConfigured()) return loadUsers();
    try {
      const rows = await window.CCSupabase.request('cc_users?select=*&order=created_at.asc');
      if (Array.isArray(rows) && rows.length) {
        const cloudUsers = rows.map(rowToUser);
        DEFAULT_USERS.forEach(seed => {
          if (!cloudUsers.some(u => normalizeEmail(u.email) === normalizeEmail(seed.email))) {
            cloudUsers.unshift(clone(seed));
          }
        });
        const prevRaw = localStorage.getItem(USERS_KEY) || '';
        const nextRaw = JSON.stringify(cloudUsers);
        saveUsers(cloudUsers);
        cloudSyncReady = true;
        if (prevRaw !== nextRaw && !opts.silent) {
          window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: getCurrentUser(), synced: true } }));
        }
        return cloudUsers;
      }
      cloudSyncReady = true;
    } catch (err) {
      if (window.console && console.warn) console.warn('[CCAuth] Supabase sync skipped:', err.message);
    }
    return loadUsers();
  }

  async function upsertUserInCloud(user) {
    if (!window.CCSupabase || !window.CCSupabase.isConfigured()) return;
    try {
      await window.CCSupabase.request('cc_users?on_conflict=id', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(userToRow(user))
      });
    } catch (err) {
      if (window.console && console.warn) console.warn('[CCAuth] Supabase save failed:', err.message);
    }
  }

  async function deleteUserInCloud(userId) {
    if (!window.CCSupabase || !window.CCSupabase.isConfigured()) return;
    try {
      await window.CCSupabase.request(`cc_users?id=eq.${encodeURIComponent(userId)}`, {
        method: 'DELETE',
        headers: { Prefer: 'return=minimal' }
      });
    } catch (err) {
      if (window.console && console.warn) console.warn('[CCAuth] Supabase delete failed:', err.message);
    }
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      return s && s.userId ? s : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(user) {
    const sess = user ? { userId: user.id, email: user.email, signedInAt: new Date().toISOString() } : null;
    try {
      if (sess) localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
    window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: getCurrentUser() } }));
  }

  function getCurrentUser() {
    const sess = getSession();
    if (!sess) return null;
    const users = loadUsers();
    const u = users.find(x => x.id === sess.userId) || null;
    return u ? sanitizeUser(u) : null;
  }

  function sanitizeUser(u) {
    return {
      id: u.id,
      email: u.email,
      displayName: u.displayName || u.email.split('@')[0],
      role: ROLE_META[u.role] ? u.role : 'member',
      verified: !!u.verified,
      createdAt: u.createdAt,
      city: u.city || '',
      bio: u.bio || '',
      chessCom: Object.assign({ username: '', avatar: '', country: '', title: '', verifiedAt: null, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 0 }, u.chessCom || {}),
      completedLessons: Object.assign({}, u.completedLessons || {})
    };
  }

  function listUsers() {
    return loadUsers().map(sanitizeUser);
  }

  function findRawUserByEmail(email) {
    const target = normalizeEmail(email);
    return loadUsers().find(u => normalizeEmail(u.email) === target) || null;
  }

  // Permission helpers
  function hasRole(allowed) {
    const u = getCurrentUser();
    if (!u) return false;
    const list = Array.isArray(allowed) ? allowed : [allowed];
    return list.includes(u.role);
  }
  const isCoFounder = () => hasRole('co-founder');
  const isSeniorMod = () => hasRole('senior-moderator');
  const canManageUsers = () => hasRole(['co-founder', 'senior-moderator']);
  const isStaff = () => hasRole(['co-founder', 'senior-moderator', 'moderator']);
  const isContributor = () => hasRole(['co-founder', 'senior-moderator', 'moderator', 'collaborator']);

  function getAssignableRoles() {
    if (isCoFounder()) return Object.keys(ROLE_META);
    if (isSeniorMod()) return SENIOR_MOD_MANAGEABLE_ROLES.slice();
    return [];
  }

  function canManageRole(targetRole) {
    if (isCoFounder()) return true;
    if (isSeniorMod()) return SENIOR_MOD_MANAGEABLE_ROLES.includes(targetRole);
    return false;
  }

  function getRoleMeta(role) {
    return ROLE_META[role] || ROLE_META.member;
  }

  // Email OTP delivery config (EmailJS Direct active by default)
  function getEmailConfig() {
    const defaults = {
      provider: 'emailjs',
      endpointUrl: '/api/send-otp',
      emailJsServiceId: 'service_p72xwct',
      emailJsTemplateId: 'template_91r5boa',
      emailJsPublicKey: 'M1zs8QiAyKthiI9L4'
    };
    try {
      const saved = JSON.parse(localStorage.getItem(EMAIL_CFG_KEY) || '{}');
      return {
        provider: saved.provider || defaults.provider,
        endpointUrl: saved.endpointUrl || defaults.endpointUrl,
        emailJsServiceId: saved.emailJsServiceId || defaults.emailJsServiceId,
        emailJsTemplateId: saved.emailJsTemplateId || defaults.emailJsTemplateId,
        emailJsPublicKey: saved.emailJsPublicKey || defaults.emailJsPublicKey
      };
    } catch (_) {
      return defaults;
    }
  }

  function saveEmailConfig(cfg) {
    try { localStorage.setItem(EMAIL_CFG_KEY, JSON.stringify(Object.assign(getEmailConfig(), cfg))); } catch (_) {}
  }

  async function dispatchOTPEmail(email, code, purpose) {
    const cfg = getEmailConfig();
    const subject = `Chai & Checkmate — Your Verification Code: ${code}`;
    const label = purpose === 'reset' ? 'password reset' : purpose === 'signup' ? 'account verification' : 'sign-in verification';

    if (cfg.provider === 'endpoint' && cfg.endpointUrl) {
      const res = await fetch(cfg.endpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to: email, code, purpose: label, subject })
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Email endpoint returned HTTP ${res.status}.`);
      }
      return { delivered: true, demoCode: null, provider: 'endpoint' };
    }

    if (cfg.provider === 'emailjs' && cfg.emailJsServiceId && cfg.emailJsTemplateId && cfg.emailJsPublicKey) {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: cfg.emailJsServiceId,
          template_id: cfg.emailJsTemplateId,
          user_id: cfg.emailJsPublicKey,
          template_params: { to_email: email, otp_code: code, purpose: label, club_name: 'Chai & Checkmate' }
        })
      });
      if (!res.ok) throw new Error(`EmailJS failed (HTTP ${res.status}). Check your Service/Template/Public Key.`);
      return { delivered: true, demoCode: null, provider: 'emailjs' };
    }

    // Demo / Static Preview fallback — clearly labeled in UI!
    return { delivered: false, demoCode: code, provider: 'demo' };
  }

  async function startSignIn(email, password) {
    const cleanEmail = normalizeEmail(email);
    if (!cleanEmail || !password) throw new Error('Please enter both your email and password.');
    await syncUsersFromCloud({ silent: true });
    const user = findRawUserByEmail(cleanEmail);
    if (!user) throw new Error('No account found for that email address.');
    const candidate = await hashPassword(password, user.salt);
    if (candidate !== user.passwordHash) throw new Error('Incorrect password. Try again or use Forgot Password.');

    const code = generateOTPCode();
    const delivery = await dispatchOTPEmail(cleanEmail, code, 'signin');
    pendingOTP = {
      purpose: 'signin',
      email: cleanEmail,
      userId: user.id,
      code,
      expiresAt: Date.now() + OTP_TTL_MS,
      attempts: 0
    };
    return { email: cleanEmail, purpose: 'signin', expiresAt: pendingOTP.expiresAt, delivery };
  }

  async function startSignUp(email, password) {
    const cleanEmail = normalizeEmail(email);
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      throw new Error('Please enter a valid email address.');
    }
    if (!password || password.length < 8) {
      throw new Error('Password must be at least 8 characters long.');
    }
    await syncUsersFromCloud({ silent: true });
    if (findRawUserByEmail(cleanEmail)) {
      throw new Error('An account with this email already exists. Please sign in instead.');
    }
    const salt = randomHex(16);
    const passwordHash = await hashPassword(password, salt);
    const code = generateOTPCode();
    const delivery = await dispatchOTPEmail(cleanEmail, code, 'signup');
    pendingOTP = {
      purpose: 'signup',
      email: cleanEmail,
      salt,
      passwordHash,
      code,
      expiresAt: Date.now() + OTP_TTL_MS,
      attempts: 0
    };
    return { email: cleanEmail, purpose: 'signup', expiresAt: pendingOTP.expiresAt, delivery };
  }

  async function startForgotPassword(email) {
    const cleanEmail = normalizeEmail(email);
    if (!cleanEmail) throw new Error('Please enter your account email address.');
    await syncUsersFromCloud({ silent: true });
    const user = findRawUserByEmail(cleanEmail);
    if (!user) throw new Error('No account found for that email address.');

    const code = generateOTPCode();
    const delivery = await dispatchOTPEmail(cleanEmail, code, 'reset');
    pendingOTP = {
      purpose: 'reset',
      email: cleanEmail,
      userId: user.id,
      code,
      expiresAt: Date.now() + OTP_TTL_MS,
      attempts: 0,
      verifiedForReset: false
    };
    return { email: cleanEmail, purpose: 'reset', expiresAt: pendingOTP.expiresAt, delivery };
  }

  async function resendOTP() {
    if (!pendingOTP) throw new Error('No active verification session. Please restart.');
    const code = generateOTPCode();
    const delivery = await dispatchOTPEmail(pendingOTP.email, code, pendingOTP.purpose);
    pendingOTP.code = code;
    pendingOTP.expiresAt = Date.now() + OTP_TTL_MS;
    pendingOTP.attempts = 0;
    return { email: pendingOTP.email, purpose: pendingOTP.purpose, expiresAt: pendingOTP.expiresAt, delivery };
  }

  function verifyOTP(inputCode) {
    if (!pendingOTP) throw new Error('No pending OTP verification. Please start again.');
    if (Date.now() > pendingOTP.expiresAt) {
      pendingOTP = null;
      throw new Error('Verification code expired. Please request a new OTP.');
    }
    const clean = String(inputCode || '').replace(/\D/g, '');
    pendingOTP.attempts += 1;
    if (pendingOTP.attempts > 5) {
      pendingOTP = null;
      throw new Error('Too many incorrect attempts. Please request a new code.');
    }
    if (clean !== pendingOTP.code) {
      throw new Error('Invalid 6-digit OTP code. Please check and try again.');
    }

    const users = loadUsers();
    if (pendingOTP.purpose === 'signin') {
      const u = users.find(x => x.id === pendingOTP.userId);
      if (!u) throw new Error('Account no longer exists.');
      u.verified = true;
      saveUsers(users);
      upsertUserInCloud(u);
      pendingOTP = null;
      setSession(u);
      return { purpose: 'signin', user: sanitizeUser(u) };
    }

    if (pendingOTP.purpose === 'signup') {
      const newUser = {
        id: 'u-' + Date.now() + '-' + randomHex(3),
        email: pendingOTP.email,
        displayName: pendingOTP.email.split('@')[0],
        role: 'member', // Default position for all new public signups
        salt: pendingOTP.salt,
        passwordHash: pendingOTP.passwordHash,
        verified: true,
        createdAt: new Date().toISOString(),
        city: 'Pakistan',
        bio: '',
        chessCom: { username: '', avatar: '', country: '', title: '', verifiedAt: null, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 0 },
        completedLessons: {}
      };
      users.push(newUser);
      saveUsers(users);
      upsertUserInCloud(newUser);
      pendingOTP = null;
      setSession(newUser);
      return { purpose: 'signup', user: sanitizeUser(newUser) };
    }

    if (pendingOTP.purpose === 'reset') {
      pendingOTP.verifiedForReset = true;
      return { purpose: 'reset', email: pendingOTP.email };
    }

    throw new Error('Unsupported verification state.');
  }

  async function completePasswordReset(newPassword) {
    if (!pendingOTP || pendingOTP.purpose !== 'reset' || !pendingOTP.verifiedForReset) {
      throw new Error('Please verify your OTP code before setting a new password.');
    }
    if (!newPassword || newPassword.length < 8) {
      throw new Error('New password must be at least 8 characters long.');
    }
    const users = loadUsers();
    const u = users.find(x => x.id === pendingOTP.userId);
    if (!u) throw new Error('Account no longer exists.');
    u.salt = randomHex(16);
    u.passwordHash = await hashPassword(newPassword, u.salt);
    saveUsers(users);
    await upsertUserInCloud(u);
    pendingOTP = null;
    setSession(u);
    return sanitizeUser(u);
  }

  function signOut() {
    pendingOTP = null;
    setSession(null);
  }

  async function updateProfile(updates) {
    const sess = getSession();
    if (!sess) throw new Error('Please sign in first.');
    const users = loadUsers();
    const u = users.find(x => x.id === sess.userId);
    if (!u) throw new Error('Account not found.');

    if (typeof updates.displayName === 'string') u.displayName = updates.displayName.trim() || u.displayName;
    if (typeof updates.city === 'string') u.city = updates.city.trim();
    if (typeof updates.bio === 'string') u.bio = updates.bio.trim();

    if (updates.newPassword) {
      if (!updates.currentPassword) throw new Error('Enter your current password to change it.');
      const check = await hashPassword(updates.currentPassword, u.salt);
      if (check !== u.passwordHash) throw new Error('Current password is incorrect.');
      if (updates.newPassword.length < 8) throw new Error('New password must be at least 8 characters.');
      u.salt = randomHex(16);
      u.passwordHash = await hashPassword(updates.newPassword, u.salt);
    }

    saveUsers(users);
    await upsertUserInCloud(u);
    window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: sanitizeUser(u) } }));
    return sanitizeUser(u);
  }

  async function syncChessComProfile(username, targetUserId) {
    const clean = String(username || '').trim().toLowerCase()
      .replace(/^https?:\/\/(www\.)?chess\.com\/member\//i, '')
      .replace(/\/.*$/, '');
    if (!clean) throw new Error('Enter a valid Chess.com username.');

    const [profileRes, statsRes] = await Promise.all([
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(clean)}`),
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(clean)}/stats`)
    ]);
    if (!profileRes.ok) throw new Error(`Chess.com player "${clean}" not found (HTTP ${profileRes.status}).`);
    const profile = await profileRes.json();
    const s = statsRes.ok ? await statsRes.json() : {};

    const chessCom = {
      username: profile.username || clean,
      avatar: profile.avatar || '',
      country: profile.country ? profile.country.split('/').pop() : '',
      title: profile.title || '',
      url: profile.url || `https://www.chess.com/member/${encodeURIComponent(clean)}`,
      verifiedAt: new Date().toISOString(),
      rapid: s.chess_rapid?.last?.rating || 0,
      blitz: s.chess_blitz?.last?.rating || 0,
      bullet: s.chess_bullet?.last?.rating || 0,
      daily: s.chess_daily?.last?.rating || 0,
      puzzles: s.tactics?.highest?.rating || 0,
      peak: Math.max(
        s.chess_rapid?.best?.rating || 0,
        s.chess_blitz?.best?.rating || 0,
        s.chess_bullet?.best?.rating || 0,
        s.chess_rapid?.last?.rating || 0,
        s.chess_blitz?.last?.rating || 0,
        s.chess_bullet?.last?.rating || 0
      )
    };

    const sess = getSession();
    const uid = targetUserId || (sess && sess.userId);
    if (uid) {
      const users = loadUsers();
      const u = users.find(x => x.id === uid);
      if (u) {
        u.chessCom = chessCom;
        saveUsers(users);
        upsertUserInCloud(u);
        window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: sanitizeUser(u) } }));
      }
    }
    return chessCom;
  }

  function toggleLessonComplete(courseId, lessonId) {
    const sess = getSession();
    if (!sess) return null;
    const users = loadUsers();
    const u = users.find(x => x.id === sess.userId);
    if (!u) return null;
    u.completedLessons = u.completedLessons || {};
    const key = `${courseId}:${lessonId}`;
    if (u.completedLessons[key]) delete u.completedLessons[key];
    else u.completedLessons[key] = true;
    saveUsers(users);
    upsertUserInCloud(u);
    window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: sanitizeUser(u) } }));
    return !!u.completedLessons[key];
  }

  // Co-Founder & Senior Moderator Account Administration
  async function adminCreateUser({ email, password, displayName, role, city }) {
    if (!canManageUsers()) throw new Error('Only Co-Founders and Senior Moderators can create accounts.');
    if (!canManageRole(role)) throw new Error('Senior Moderators can only create Moderator, Collaborator, or Member accounts.');
    const cleanEmail = normalizeEmail(email);
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error('Enter a valid email.');
    if (!password || password.length < 8) throw new Error('Password must be at least 8 characters.');
    if (!ROLE_META[role]) throw new Error('Invalid role.');
    await syncUsersFromCloud({ silent: true });
    const users = loadUsers();
    if (users.some(u => normalizeEmail(u.email) === cleanEmail)) throw new Error('An account with this email already exists.');

    const salt = randomHex(16);
    const passwordHash = await hashPassword(password, salt);
    const newUser = {
      id: 'u-' + Date.now() + '-' + randomHex(3),
      email: cleanEmail,
      displayName: (displayName || cleanEmail.split('@')[0]).trim(),
      role,
      salt,
      passwordHash,
      verified: true,
      createdAt: new Date().toISOString(),
      city: (city || 'Pakistan').trim(),
      bio: '',
      chessCom: { username: '', avatar: '', country: '', title: '', verifiedAt: null, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 0 },
      completedLessons: {}
    };
    users.push(newUser);
    saveUsers(users);
    await upsertUserInCloud(newUser);
    window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: getCurrentUser() } }));
    return sanitizeUser(newUser);
  }

  function adminUpdateRole(userId, newRole) {
    if (!canManageUsers()) throw new Error('Only Co-Founders and Senior Moderators can change roles.');
    if (!ROLE_META[newRole]) throw new Error('Invalid role.');
    if (!canManageRole(newRole)) throw new Error('You can only assign Moderator, Collaborator, or Member roles.');
    const users = loadUsers();
    const u = users.find(x => x.id === userId);
    if (!u) throw new Error('User not found.');
    if (!canManageRole(u.role)) throw new Error('You do not have permission to change this account’s role.');
    const coFounderCount = users.filter(x => x.role === 'co-founder').length;
    if (u.role === 'co-founder' && newRole !== 'co-founder' && coFounderCount <= 1) {
      throw new Error('Cannot demote the last remaining Co-Founder.');
    }
    u.role = newRole;
    saveUsers(users);
    upsertUserInCloud(u);
    window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: getCurrentUser() } }));
    return sanitizeUser(u);
  }

  async function adminResetPassword(userId, newPassword) {
    if (!canManageUsers()) throw new Error('Only Co-Founders and Senior Moderators can reset user passwords.');
    if (!newPassword || newPassword.length < 8) throw new Error('New password must be at least 8 characters.');
    const users = loadUsers();
    const u = users.find(x => x.id === userId);
    if (!u) throw new Error('User not found.');
    if (!canManageRole(u.role)) throw new Error('You do not have permission to reset this account’s password.');
    u.salt = randomHex(16);
    u.passwordHash = await hashPassword(newPassword, u.salt);
    saveUsers(users);
    await upsertUserInCloud(u);
    return sanitizeUser(u);
  }

  function adminDeleteUser(userId) {
    if (!canManageUsers()) throw new Error('Only Co-Founders and Senior Moderators can remove accounts.');
    const sess = getSession();
    if (sess && sess.userId === userId) throw new Error('You cannot remove your own currently signed-in account.');
    const users = loadUsers();
    const target = users.find(x => x.id === userId);
    if (!target) throw new Error('User not found.');
    if (!canManageRole(target.role)) throw new Error('You do not have permission to remove this account.');
    const coFounderCount = users.filter(x => x.role === 'co-founder').length;
    if (target.role === 'co-founder' && coFounderCount <= 1) {
      throw new Error('Cannot remove the last remaining Co-Founder.');
    }
    saveUsers(users.filter(x => x.id !== userId));
    deleteUserInCloud(userId);
    window.dispatchEvent(new CustomEvent('cc:auth-changed', { detail: { user: getCurrentUser() } }));
  }

  // Kick off background cloud sync on load so Account & Role Management stays live across devices
  if (typeof window !== 'undefined' && window.CCSupabase && window.CCSupabase.isConfigured()) {
    syncUsersFromCloud();
  }

  window.CCAuth = {
    ROLE_META,
    SENIOR_MOD_MANAGEABLE_ROLES,
    syncUsersFromCloud,
    isCloudConnected: () => !!(window.CCSupabase && window.CCSupabase.isConfigured()),
    getCurrentUser,
    listUsers,
    hasRole,
    isCoFounder,
    isSeniorMod,
    canManageUsers,
    getAssignableRoles,
    canManageRole,
    isStaff,
    isContributor,
    getRoleMeta,
    getEmailConfig,
    saveEmailConfig,
    startSignIn,
    startSignUp,
    startForgotPassword,
    resendOTP,
    verifyOTP,
    completePasswordReset,
    signOut,
    updateProfile,
    syncChessComProfile,
    toggleLessonComplete,
    adminCreateUser,
    adminUpdateRole,
    adminResetPassword,
    adminDeleteUser
  };
})();
