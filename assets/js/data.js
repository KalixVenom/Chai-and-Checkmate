/* ============================================================================
   CHAI & CHECKMATE — Club Data & Live Chess.com Sync Store
   ----------------------------------------------------------------------------
   VERIFIED PUBLIC INFO (grounded in public listings for Chai & Checkmate):
     • Name: Chai & Checkmate ("Chai AND Checkmate" on Chess.com)
     • Identity: Virtual Pakistani Chess Club (all regions, 100–2400+ Elo)
     • Co-Founders: xCr3p (~2407 peak Rapid) & Venom (~1500–1547 peak, OTB Sindh
       Olympics & inter-collegiate competitor)
     • Core Hubs: Chess.com club, WhatsApp groups (general, tier-based, and
       dedicated girls-only group), r/PakistanChess announcements
     • Formats: Bullet, Blitz, Rapid, and Freestyle nightly arenas & events

   EDITING / LIVE DATA:
     • Players beyond the two verified founders, tournament standings, and
       contact placeholders are clearly flagged as SAMPLE / CONFIGURABLE data.
     • Use the "Sync / Data" button in the top navigation bar (or edit this file
       directly) to connect your Chess.com club slug for live ratings!
   ============================================================================ */

(function () {
  const STORAGE_KEY = 'cc_club_overrides_v3';

  const DEFAULT_DATA = {
    meta: {
      name: 'Chai & Checkmate',
      chessComName: 'Chai AND Checkmate',
      tagline: 'Pakistani Chess Club',
      subtitle: 'Sip chai. Play sharp. Grow together.',
      chessComClubSlug: 'chai-and-checkmate',
      dataMode: 'manual',   // 'manual' | 'live'
      lastSyncedAt: null,
      currentMonthLabel: 'December 2026',
      podiumFormula: {
        // Points awarded per tournament finish (scaled by event type weight)
        rankPoints: [25, 18, 15, 12, 10, 8, 6, 4, 2, 1],
        weights: { daily: 1.0, occasional: 1.5, monthly: 2.0 },
        categories: ['bullet', 'blitz', 'rapid', 'freestyle']
      }
    },

    // Public verified facts about the community
    community: {
      summary: 'Chai & Checkmate is a virtual Pakistani chess community bringing players from across Pakistan together over warm conversation and sharp chess. Built primarily on Chess.com and WhatsApp, our club welcomes every rating from complete beginners (100 Elo) to advanced players (2400+ Elo).',
      mission: 'To build Pakistan’s friendliest, fairest, and most active online chess club — where nightly tournaments, structured tier-based groups, beginner mentoring, and an inclusive community space come together every single evening.',
      highlights: [
        { icon: '☕', label: 'Nightly Arenas', value: 'Daily', desc: 'Rotating Bullet, Blitz, Rapid & Freestyle voted by members.' },
        { icon: '📊', label: 'Skill Spectrum', value: '100–2400+', desc: 'Separate rating-tier WhatsApp groups for fair, focused growth.' },
        { icon: '🎓', label: 'Mentorship', value: 'Coaching', desc: 'Guided beginner sessions, game reviews, and opening study.' },
        { icon: '🛡️', label: 'Fair Play', value: 'Zero Tolerance', desc: 'Moderated by Chai & Checkmate MODs for clean competition.' }
      ],
      pillars: [
        {
          icon: '⚔️',
          title: 'Daily Rotating Tournaments',
          text: 'Every evening features a community-polled Chess.com event — Rapid Swiss, 3+0 Rated Blitz Arenas, high-speed Bullet Arenas, or wild Freestyle (Chess960) battles.'
        },
        {
          icon: '🪜',
          title: 'Tier-Based Rating Groups',
          text: 'Members are grouped by skill tier (Beginners, Club, Intermediate, and Advanced) so you always have sparring partners, puzzles, and discussions matched to your level.'
        },
        {
          icon: '🌸',
          title: 'Dedicated Women’s Space',
          text: 'Alongside our main community chats, we maintain a dedicated girls-only WhatsApp group so women and girls across Pakistan can play, learn, and connect comfortably.'
        },
        {
          icon: '🧠',
          title: 'Coaching & Game Review',
          text: 'Higher-rated players and founders host mentoring sessions for newcomers — turning everyday blunders into concrete tactical and endgame habits.'
        },
        {
          icon: '🏆',
          title: 'Monthly Cross-Format Podium',
          text: 'All points earned across Bullet, Blitz, Rapid, and Freestyle events count toward our overall Monthly Podium — rewarding consistency and all-round mastery.'
        },
        {
          icon: '🤖',
          title: 'MOD-Built Club Tools & Bot',
          text: 'From custom club bots built by Chai & Checkmate MODs to interactive aspect-based puzzles, we craft tools tailored for Pakistani chess improvement.'
        }
      ],
      tiers: [
        { name: 'Chai Sippers (Beginners)', range: '100 – 999 Elo', focus: 'Board vision, basic mates, opening principles & blunder checks', badge: 'amber' },
        { name: 'Patti Taktik (Club)', range: '1000 – 1499 Elo', focus: 'Tactical motifs, forks/pins, fundamental endgames & steady time management', badge: 'teal' },
        { name: 'Masala Masters (Intermediate)', range: '1500 – 1899 Elo', focus: 'Pawn structures, prophylaxis, middlegame plans & tournament prep', badge: 'espresso' },
        { name: 'Grandmaster Tapri (Advanced)', range: '1900 – 2400+ Elo', focus: 'Deep calculation, repertoire novelties, complex endgames & mentorship', badge: 'teal' }
      ],
      rules: [
        'Strict fair play: engine assistance, outside help, or sandbagging leads to immediate removal from the club and podium.',
        'Respect every member across all chats, especially inside mixed and girls-only groups — no harassment or spam.',
        'Show up on time for scheduled arenas and Swiss rounds; aborting or stalling games intentionally hurts the community.',
        'Keep match chat friendly — analyze, laugh about wild tactics, and say GG after every game.',
        'To count toward the Monthly Podium, use your registered Chess.com username in club events.'
      ]
    },

    // Verified co-founders from public community announcements
    founders: [
      {
        handle: 'xCr3p',
        role: 'Co-Founder & Admin',
        initials: 'XC',
        accent: 'espresso',
        peakDisplay: '~2407 Rapid (Peak)',
        specialty: 'Competitive Direction & High-Tier Mentorship',
        bio: 'Co-founder of Chai & Checkmate and one of the community’s strongest players (peak Chess.com Rapid rating around 2407). Helps steer club competition standards, advanced training discussions, and fair-play standards.',
        highlights: ['Peak Rapid ~2407 on Chess.com', 'Club Strategy & Competition Lead', 'Advanced Game Analysis & Fair Play'],
        chessComUrl: 'https://www.chess.com/member/xCr3p'
      },
      {
        handle: 'Venom',
        role: 'Co-Founder & Admin',
        initials: 'VN',
        accent: 'teal',
        peakDisplay: '~1500–1547 (Peak)',
        specialty: 'Community Operations, Events & OTB Experience',
        bio: 'Co-founder and core organizer keeping Chai & Checkmate’s nightly tournaments, WhatsApp tier groups, and beginner coaching humming. Active in over-the-board Pakistani chess including the Sindh Olympics and inter-collegiate events.',
        highlights: ['Sindh Olympics & Inter-Collegiate OTB', 'Daily Tournament & Poll Coordinator', 'Beginner Outreach & Tier Management'],
        chessComUrl: 'https://www.chess.com/club/chai-and-checkmate'
      }
    ],

    moderators: [
      { name: 'Chai & Checkmate MODs', role: 'Tournament Ops & Bot Creators', note: 'Fair-play checks, nightly arena setup, and custom club bot development. Add individual MOD handles in data.js.' }
    ],

    // Original verified Co-Founders only — no dummy/sample players.
    // Sync your Chess.com club slug or add members manually as Co-Founder / Senior Mod / Mod.
    players: [
      { username: 'xCr3p', displayName: 'xCr3p', city: 'Pakistan', role: 'Co-Founder', verified: true, isSample: false, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 2407, trend: '—', games: 0 },
      { username: 'Venom', displayName: 'Venom', city: 'Sindh, PK', role: 'Co-Founder', verified: true, isSample: false, rapid: 0, blitz: 0, bullet: 0, daily: 0, puzzles: 0, peak: 1547, trend: '—', games: 0 }
    ],

    // Real club tournaments & results (added manually by Co-Founders / Senior Mods / Mods).
    tournaments: [],

    // Official Media & Social Hub
    media: [
      {
        platform: 'Chess.com Club',
        handle: 'chai-and-checkmate',
        icon: '♟️',
        status: 'Official Hub',
        statusType: 'teal',
        desc: 'Official home for our daily Rapid, Blitz, Bullet, and Freestyle tournaments, member ladder, and club matches.',
        cta: 'Join on Chess.com',
        url: 'https://www.chess.com/club/chai-and-checkmate'
      },
      {
        platform: 'WhatsApp Community',
        handle: 'General • Rating Tiers • Girls-Only',
        icon: '💬',
        status: 'Official Invite',
        statusType: 'teal',
        desc: 'Our daily heartbeat: tournament voting polls, pairing reminders, puzzle discussions, mentoring, and dedicated safe spaces.',
        cta: 'Join WhatsApp',
        url: 'https://chat.whatsapp.com/BssFkhCQQz8Ieu8K48AiiM'
      },
      {
        platform: 'Instagram',
        handle: '@chai.checkmate',
        icon: '📸',
        status: 'Official Page',
        statusType: 'teal',
        desc: 'Monthly podium posters, tactic reels, tournament brackets, and club highlights.',
        cta: 'Open Instagram',
        url: 'https://www.instagram.com/chai.checkmate?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=='
      },
      {
        platform: 'Discord Server',
        handle: 'discord.gg/H6WdJacAZ',
        icon: '🎧',
        status: 'Official Server',
        statusType: 'teal',
        desc: 'Voice rooms for live arena commentary, team battles, and coaching study sessions.',
        cta: 'Join Discord',
        url: 'https://discord.gg/H6WdJacAZ'
      },
      {
        platform: 'Reddit Community',
        handle: 'r/chaiandcheckmate',
        icon: '📣',
        status: 'Official Subreddit',
        statusType: 'teal',
        desc: 'Official Chai & Checkmate announcements, tournament recaps, puzzles, and community discussions.',
        cta: 'Visit Subreddit',
        url: 'https://www.reddit.com/r/chaiandcheckmate/s/T2rALavDid'
      },
      {
        platform: 'YouTube / Twitch',
        handle: 'Add channel link',
        icon: '🎥',
        status: 'Optional',
        statusType: 'amber',
        desc: 'Streamed finals, founder game reviews, opening traps, and occasional community simuls.',
        cta: 'Configure Channel',
        url: '#open-settings'
      }
    ],

    // Official Contact Info (editable only by Co-Founder & Senior Moderator)
    contact: {
      email: 'chai.n.checkmate@gmail.com',
      whatsappUrl: 'https://chat.whatsapp.com/BssFkhCQQz8Ieu8K48AiiM',
      instagramUrl: 'https://www.instagram.com/chai.checkmate?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==',
      discordUrl: 'https://discord.gg/H6WdJacAZ',
      whatsappNote: 'Join our official WhatsApp community directly for nightly polls, pairing reminders, and tier groups.',
      timezone: 'Pakistan Standard Time (PKT, UTC+5)',
      peakHours: 'Nightly tournaments typically 8:30 PM – 11:30 PM PKT',
      chessComSearch: 'https://www.chess.com/club/chai-and-checkmate',
      reddit: 'https://www.reddit.com/r/chaiandcheckmate/s/T2rALavDid'
    },

    highlightsReel: [
      { title: 'DIESEL Bot Arena Now Live', tag: 'Club Bot', date: '2500–3500', desc: 'Challenge DIESEL — Chai & Checkmate’s custom MOD-built bot across 2500, 3000, and 3500 strengths!' },
      { title: 'Nightly Club Tournaments', tag: 'Daily', date: 'Every Night', desc: 'Rotating Bullet, Blitz, Rapid, and Freestyle (Chess960) events organized via Chess.com and WhatsApp polls.' },
      { title: 'Beginner Mentoring Sessions', tag: 'Coaching', date: 'Ongoing', desc: 'Supportive walkthroughs on opening principles, king safety, tactics, and converting endgames.' },
      { title: 'Official Chess.com Hub', tag: 'Community', date: 'Open to All', desc: 'Pakistani chess players from 100 to 2400+ Elo welcome across general, tier-based, and girls-only spaces.' }
    ]
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadOverrides() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function mergeData() {
    const base = deepClone(DEFAULT_DATA);
    const ov = loadOverrides();
    if (!ov) return base;
    if (ov.meta) base.meta = Object.assign(base.meta, ov.meta);
    if (Array.isArray(ov.players)) base.players = ov.players;
    if (Array.isArray(ov.tournaments)) base.tournaments = ov.tournaments;
    if (Array.isArray(ov.media) && ov.media.length) base.media = ov.media;
    if (ov.contact) base.contact = Object.assign(base.contact, ov.contact);
    if (Array.isArray(ov.customPuzzles)) base.customPuzzles = ov.customPuzzles;
    if (Array.isArray(ov.deletedPuzzleIds)) base.deletedPuzzleIds = ov.deletedPuzzleIds;
    if (Array.isArray(ov.courses)) base.courses = ov.courses;
    return base;
  }

  let state = mergeData();

  // ---- Supabase Cloud Sync Helpers (cc_store) ----
  async function syncFromCloud(opts = {}) {
    if (!window.CCSupabase || !window.CCSupabase.isConfigured()) return state;
    try {
      const rows = await window.CCSupabase.request('cc_store?key=eq.club_state&select=value');
      if (Array.isArray(rows) && rows.length && rows[0].value && typeof rows[0].value === 'object') {
        const cloudOv = rows[0].value;
        const prevRaw = localStorage.getItem(STORAGE_KEY) || '';
        const nextRaw = JSON.stringify(cloudOv);
        if (Object.keys(cloudOv).length) {
          try { localStorage.setItem(STORAGE_KEY, nextRaw); } catch (_) {}
          state = mergeData();
          if (prevRaw !== nextRaw && !opts.silent) {
            window.dispatchEvent(new CustomEvent('cc:data-updated', { detail: state }));
          }
        }
      }
    } catch (err) {
      if (window.console && console.warn) console.warn('[CCData] Supabase sync skipped:', err.message);
    }
    return state;
  }

  async function pushOverridesToCloud(obj) {
    if (!window.CCSupabase || !window.CCSupabase.isConfigured()) return;
    try {
      await window.CCSupabase.request('cc_store?on_conflict=key', {
        method: 'POST',
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify({
          key: 'club_state',
          value: obj || {},
          updated_at: new Date().toISOString()
        })
      });
    } catch (err) {
      if (window.console && console.warn) console.warn('[CCData] Supabase save failed:', err.message);
    }
  }

  function saveOverrides(partial) {
    const current = loadOverrides() || {};
    const next = Object.assign({}, current, partial);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (_) {}
    state = mergeData();
    pushOverridesToCloud(next);
    window.dispatchEvent(new CustomEvent('cc:data-updated', { detail: state }));
    return state;
  }

  function resetOverrides() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    state = deepClone(DEFAULT_DATA);
    pushOverridesToCloud({});
    window.dispatchEvent(new CustomEvent('cc:data-updated', { detail: state }));
    return state;
  }

  if (typeof window !== 'undefined' && window.CCSupabase && window.CCSupabase.isConfigured()) {
    syncFromCloud();
  }

  function getPlayerByUsername(username) {
    const lower = String(username || '').toLowerCase();
    return state.players.find(p => p.username.toLowerCase() === lower) || null;
  }

  function getDisplayName(username) {
    const p = getPlayerByUsername(username);
    return p ? p.displayName : username;
  }

  function computeOverallRating(player) {
    const vals = [player.rapid, player.blitz, player.bullet].filter(v => typeof v === 'number' && v > 0);
    if (!vals.length) return 0;
    // Weighted average emphasizing Rapid (45%), Blitz (35%), Bullet (20%)
    const r = player.rapid || 0, b = player.blitz || 0, u = player.bullet || 0;
    if (r && b && u) return Math.round(r * 0.45 + b * 0.35 + u * 0.20);
    return Math.round(vals.reduce((a, c) => a + c, 0) / vals.length);
  }

  function getTierLabel(rating) {
    if (rating >= 1900) return { name: 'Advanced', badge: 'badge-teal' };
    if (rating >= 1500) return { name: 'Intermediate', badge: 'badge-espresso' };
    if (rating >= 1000) return { name: 'Club', badge: 'badge-amber' };
    return { name: 'Beginner', badge: 'badge-sample' };
  }

  /**
   * Computes Monthly Podium across ALL completed tournaments and ALL categories
   * (bullet, blitz, rapid, freestyle) using configurable rankPoints * event weight.
   */
  function computeMonthlyPodium() {
    const { rankPoints, weights } = state.meta.podiumFormula;
    const map = {};

    state.tournaments
      .filter(t => t.status === 'completed' && Array.isArray(t.results))
      .forEach(t => {
        const w = weights[t.category === 'freestyle' && t.type === 'occasional' ? 'occasional' : t.type] || 1.0;
        const typeWeight = weights[t.type] || 1.0;
        const weight = t.type === 'daily' ? typeWeight : (t.type === 'monthly' ? weights.monthly : weights.occasional);
        void w;

        t.results.forEach(res => {
          const ptsBase = rankPoints[res.rank - 1] || 0;
          const pts = Math.round(ptsBase * weight);
          const key = res.username.toLowerCase();
          if (!map[key]) {
            const p = getPlayerByUsername(res.username);
            map[key] = {
              username: res.username,
              displayName: p ? p.displayName : res.username,
              city: p ? p.city : 'Pakistan',
              role: p ? p.role : 'Member',
              overall: p ? computeOverallRating(p) : 0,
              isSample: p ? !!p.isSample : true,
              totalPoints: 0,
              eventsPlayed: 0,
              wins: 0,
              breakdown: { bullet: 0, blitz: 0, rapid: 0, freestyle: 0 }
            };
          }
          map[key].totalPoints += pts;
          map[key].eventsPlayed += 1;
          if (res.rank === 1) map[key].wins += 1;
          if (map[key].breakdown[t.category] !== undefined) {
            map[key].breakdown[t.category] += pts;
          }
        });
      });

    return Object.values(map).sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
      if (b.wins !== a.wins) return b.wins - a.wins;
      return b.overall - a.overall;
    });
  }

  /**
   * Live Chess.com Public API Sync
   * Fetches club members from https://api.chess.com/pub/club/{slug}/members
   * and individual ratings from https://api.chess.com/pub/player/{user}/stats
   */
  async function syncFromChessCom(clubSlug, options = {}) {
    const cleanSlug = String(clubSlug || '').trim().toLowerCase()
      .replace(/^https?:\/\/(www\.)?chess\.com\/club\//i, '')
      .replace(/\/.*$/, '');
    if (!cleanSlug) throw new Error('Please enter a valid Chess.com club slug (e.g. from chess.com/club/YOUR-SLUG).');

    const onProgress = typeof options.onProgress === 'function' ? options.onProgress : () => {};
    const maxMembers = options.maxMembers || 200;

    onProgress(`Fetching members for "${cleanSlug}"...`);
    const memberRes = await fetch(`https://api.chess.com/pub/club/${encodeURIComponent(cleanSlug)}/members`);
    if (!memberRes.ok) {
      throw new Error(`Chess.com club "${cleanSlug}" not found (HTTP ${memberRes.status}). Check the URL slug.`);
    }
    const memberJson = await memberRes.json();

    // Prioritize weekly & monthly active players, dedupe
    const seen = new Set();
    const rawList = []
      .concat(memberJson.weekly || [])
      .concat(memberJson.monthly || [])
      .concat(memberJson.all_time || []);
    const usernames = [];
    for (const entry of rawList) {
      const u = entry.username;
      if (u && !seen.has(u.toLowerCase())) {
        seen.add(u.toLowerCase());
        usernames.push(u);
      }
      if (usernames.length >= maxMembers) break;
    }

    if (!usernames.length) throw new Error('No public members were returned for this club.');

    const players = [];
    const batchSize = 5;
    for (let i = 0; i < usernames.length; i += batchSize) {
      const batch = usernames.slice(i, i + batchSize);
      onProgress(`Syncing ratings ${Math.min(i + batch.length, usernames.length)} / ${usernames.length}...`);
      const results = await Promise.all(batch.map(async username => {
        try {
          const r = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(username)}/stats`);
          if (!r.ok) return null;
          const s = await r.json();
          const rapid = s.chess_rapid?.last?.rating || 0;
          const blitz = s.chess_blitz?.last?.rating || 0;
          const bullet = s.chess_bullet?.last?.rating || 0;
          const daily = s.chess_daily?.last?.rating || 0;
          const puzzles = s.tactics?.highest?.rating || 0;
          const peak = Math.max(
            s.chess_rapid?.best?.rating || 0,
            s.chess_blitz?.best?.rating || 0,
            s.chess_bullet?.best?.rating || 0,
            rapid, blitz, bullet
          );
          const games =
            (s.chess_rapid?.record?.win || 0) + (s.chess_rapid?.record?.loss || 0) + (s.chess_rapid?.record?.draw || 0) +
            (s.chess_blitz?.record?.win || 0) + (s.chess_blitz?.record?.loss || 0) + (s.chess_blitz?.record?.draw || 0) +
            (s.chess_bullet?.record?.win || 0) + (s.chess_bullet?.record?.loss || 0) + (s.chess_bullet?.record?.draw || 0);
          const lower = username.toLowerCase();
          const isFounder = lower === 'xcr3p' || lower === 'venom';
          return {
            username,
            displayName: username,
            city: 'Pakistan',
            role: isFounder ? 'Co-Founder' : 'Member',
            verified: true,
            isSample: false,
            rapid, blitz, bullet, daily, puzzles, peak,
            trend: 'Live',
            games
          };
        } catch (_) {
          return null;
        }
      }));
      results.filter(Boolean).forEach(p => players.push(p));
    }

    if (!players.length) throw new Error('Could not load player stats from Chess.com.');

    players.sort((a, b) => computeOverallRating(b) - computeOverallRating(a));

    saveOverrides({
      meta: Object.assign({}, state.meta, {
        chessComClubSlug: cleanSlug,
        dataMode: 'live',
        lastSyncedAt: new Date().toISOString()
      }),
      players
    });

    return players;
  }

  // ---- Manual CRUD Helpers (Co-Founders, Moderators & Collaborators) ----

  function addOrUpdatePlayer(player) {
    const cleanUser = String(player.username || '').trim();
    if (!cleanUser) throw new Error('Username is required.');
    const list = state.players.slice();
    const record = {
      username: cleanUser,
      displayName: String(player.displayName || cleanUser).trim(),
      city: String(player.city || 'Pakistan').trim(),
      role: String(player.role || 'Member').trim(),
      verified: !!player.verified,
      isSample: false,
      rapid: Number(player.rapid) || 0,
      blitz: Number(player.blitz) || 0,
      bullet: Number(player.bullet) || 0,
      daily: Number(player.daily) || 0,
      puzzles: Number(player.puzzles) || 0,
      peak: Number(player.peak) || Math.max(Number(player.rapid) || 0, Number(player.blitz) || 0, Number(player.bullet) || 0),
      trend: String(player.trend || '0').trim(),
      games: Number(player.games) || 0
    };
    const idx = list.findIndex(p => p.username.toLowerCase() === cleanUser.toLowerCase());
    if (idx >= 0) list[idx] = Object.assign({}, list[idx], record);
    else list.push(record);
    saveOverrides({ players: list });
    return record;
  }

  function deletePlayer(username) {
    const lower = String(username || '').toLowerCase();
    const list = state.players.filter(p => p.username.toLowerCase() !== lower);
    saveOverrides({ players: list });
  }

  function addOrUpdateTournament(tourn) {
    const list = state.tournaments.slice();
    const id = tourn.id || ('tourn-' + Date.now());
    const idx = list.findIndex(t => t.id === id);
    const existing = idx >= 0 ? list[idx] : null;
    const record = {
      id,
      title: String(tourn.title || '').trim(),
      type: tourn.type || 'daily',
      category: tourn.category || 'rapid',
      timeControl: String(tourn.timeControl || '10+0 Arena').trim(),
      formatLabel: String(tourn.formatLabel || 'Club Event').trim(),
      date: tourn.date || new Date().toISOString().slice(0, 10),
      timePKT: String(tourn.timePKT || '9:30 PM PKT').trim(),
      status: tourn.status || 'upcoming',
      playersCount: Number(tourn.playersCount) || (existing ? existing.playersCount : 0),
      rated: !!tourn.rated,
      isSample: false,
      notes: String(tourn.notes || '').trim(),
      url: String(tourn.url || 'https://www.chess.com/club/chai-and-checkmate').trim(),
      results: Array.isArray(tourn.results) ? tourn.results : (existing ? existing.results : [])
    };
    if (!record.title) throw new Error('Tournament title is required.');
    if (idx >= 0) list[idx] = record;
    else list.unshift(record);
    saveOverrides({ tournaments: list });
    return record;
  }

  function deleteTournament(id) {
    saveOverrides({ tournaments: state.tournaments.filter(t => t.id !== id) });
  }

  function setTournamentResults(tournamentId, results) {
    const list = state.tournaments.slice();
    const idx = list.findIndex(t => t.id === tournamentId);
    if (idx < 0) throw new Error('Tournament not found.');
    const cleaned = (results || [])
      .filter(r => r && String(r.username || '').trim())
      .map((r, i) => ({
        rank: Number(r.rank) || (i + 1),
        username: String(r.username).trim(),
        score: String(r.score || '—').trim(),
        performance: Number(r.performance) || 0
      }))
      .sort((a, b) => a.rank - b.rank);
    list[idx] = Object.assign({}, list[idx], {
      results: cleaned,
      status: cleaned.length ? 'completed' : list[idx].status,
      playersCount: Math.max(Number(list[idx].playersCount) || 0, cleaned.length),
      isSample: false
    });
    saveOverrides({ tournaments: list });
    return list[idx];
  }

  function getAllPuzzles() {
    const base = Array.isArray(window.CCPuzzles) ? window.CCPuzzles : [];
    const custom = Array.isArray(state.customPuzzles) ? state.customPuzzles : [];
    const deleted = new Set(Array.isArray(state.deletedPuzzleIds) ? state.deletedPuzzleIds : []);
    const merged = base.filter(p => !deleted.has(p.id)).map(p => {
      const ov = custom.find(c => c.id === p.id);
      return ov ? Object.assign({}, p, ov) : p;
    });
    custom.forEach(c => {
      if (!deleted.has(c.id) && !base.some(b => b.id === c.id)) {
        merged.unshift(c);
      }
    });
    return merged;
  }

  function addOrUpdatePuzzle(puzzle) {
    const custom = Array.isArray(state.customPuzzles) ? state.customPuzzles.slice() : [];
    const deleted = (Array.isArray(state.deletedPuzzleIds) ? state.deletedPuzzleIds : []).filter(id => id !== puzzle.id);
    const record = {
      id: puzzle.id || ('cpuz-' + Date.now()),
      title: String(puzzle.title || '').trim(),
      category: puzzle.category || 'Tactics',
      difficulty: puzzle.difficulty || 'Intermediate',
      rating: Number(puzzle.rating) || 1200,
      fen: String(puzzle.fen || '').trim(),
      sideLabel: String(puzzle.fen || '').split(/\s+/)[1] === 'b' ? 'Black to move' : 'White to move',
      theme: String(puzzle.theme || 'Club Puzzle').trim(),
      prompt: String(puzzle.prompt || 'Find the best move!').trim(),
      hint: String(puzzle.hint || 'Check forcing moves first.').trim(),
      explanation: String(puzzle.explanation || '').trim(),
      solution: Array.isArray(puzzle.solution) ? puzzle.solution.map(s => String(s).trim().toLowerCase()).filter(Boolean) : [],
      isCustom: true,
      addedBy: puzzle.addedBy || 'Club Staff'
    };
    if (!record.title) throw new Error('Puzzle title is required.');
    if (!record.fen) throw new Error('FEN is required.');
    if (!record.solution.length) throw new Error('Provide at least one UCI solution move (e.g. e2e4).');
    const idx = custom.findIndex(c => c.id === record.id);
    if (idx >= 0) custom[idx] = record;
    else custom.unshift(record);
    saveOverrides({ customPuzzles: custom, deletedPuzzleIds: deleted });
    return record;
  }

  function deletePuzzle(id) {
    const custom = (Array.isArray(state.customPuzzles) ? state.customPuzzles : []).filter(p => p.id !== id);
    const deleted = Array.isArray(state.deletedPuzzleIds) ? state.deletedPuzzleIds.slice() : [];
    if (!deleted.includes(id)) deleted.push(id);
    saveOverrides({ customPuzzles: custom, deletedPuzzleIds: deleted });
  }

  function getAllCourses() {
    if (Array.isArray(state.courses) && state.courses.length) return state.courses;
    return deepClone(Array.isArray(window.CCDefaultCourses) ? window.CCDefaultCourses : []);
  }

  function addOrUpdateCourse(course) {
    const list = getAllCourses().slice();
    const id = course.id || ('course-' + Date.now());
    const idx = list.findIndex(c => c.id === id);
    const existing = idx >= 0 ? list[idx] : null;
    const record = {
      id,
      title: String(course.title || '').trim(),
      category: course.category || 'Tactics',
      level: course.level || 'Beginner',
      instructor: String(course.instructor || 'Club Team').trim(),
      duration: String(course.duration || '').trim() || `${(existing ? existing.lessons.length : 0) || 1} Lesson(s)`,
      summary: String(course.summary || '').trim(),
      fen: String(course.fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1').trim(),
      lessons: Array.isArray(course.lessons) ? course.lessons : (existing ? existing.lessons : [])
    };
    if (!record.title) throw new Error('Course title is required.');
    if (idx >= 0) list[idx] = record;
    else list.unshift(record);
    saveOverrides({ courses: list });
    return record;
  }

  function deleteCourse(courseId) {
    const list = getAllCourses().filter(c => c.id !== courseId);
    saveOverrides({ courses: list });
  }

  function addLessonToCourse(courseId, lesson) {
    const list = getAllCourses().slice();
    const idx = list.findIndex(c => c.id === courseId);
    if (idx < 0) throw new Error('Course not found.');
    const c = Object.assign({}, list[idx], { lessons: (list[idx].lessons || []).slice() });
    const lRec = {
      id: lesson.id || ('l-' + Date.now()),
      title: String(lesson.title || '').trim(),
      duration: String(lesson.duration || '10 min').trim(),
      fen: String(lesson.fen || c.fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1').trim(),
      body: String(lesson.body || '').trim(),
      takeaways: Array.isArray(lesson.takeaways)
        ? lesson.takeaways.map(s => String(s).trim()).filter(Boolean)
        : String(lesson.takeaways || '').split('\n').map(s => s.trim()).filter(Boolean)
    };
    if (!lRec.title) throw new Error('Lesson title is required.');
    const li = c.lessons.findIndex(x => x.id === lRec.id);
    if (li >= 0) c.lessons[li] = lRec;
    else c.lessons.push(lRec);
    c.duration = `${c.lessons.length} Lesson${c.lessons.length === 1 ? '' : 's'}`;
    list[idx] = c;
    saveOverrides({ courses: list });
    return lRec;
  }

  function deleteLessonFromCourse(courseId, lessonId) {
    const list = getAllCourses().slice();
    const idx = list.findIndex(c => c.id === courseId);
    if (idx < 0) return;
    const c = Object.assign({}, list[idx], { lessons: (list[idx].lessons || []).filter(l => l.id !== lessonId) });
    c.duration = `${c.lessons.length} Lesson${c.lessons.length === 1 ? '' : 's'}`;
    list[idx] = c;
    saveOverrides({ courses: list });
  }

  window.CCData = {
    getState: () => state,
    syncFromCloud,
    saveOverrides,
    resetOverrides,
    getPlayerByUsername,
    getDisplayName,
    computeOverallRating,
    getTierLabel,
    computeMonthlyPodium,
    syncFromChessCom,
    addOrUpdatePlayer,
    deletePlayer,
    addOrUpdateTournament,
    deleteTournament,
    setTournamentResults,
    getAllPuzzles,
    addOrUpdatePuzzle,
    deletePuzzle,
    getAllCourses,
    addOrUpdateCourse,
    deleteCourse,
    addLessonToCourse,
    deleteLessonFromCourse
  };
})();
