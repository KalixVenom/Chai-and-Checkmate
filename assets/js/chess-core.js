/* ============================================================================
   CHAI & CHECKMATE — Zero-Dependency Chess Rules Engine & Custom SVG Pieces
   Full support for: FEN, legal moves, pins, check, checkmate, stalemate,
   castling, en passant, pawn promotion, UCI, and SAN notation.
   ============================================================================ */

(function () {
  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  function sqToRC(sq) {
    const f = sq.charCodeAt(0) - 97;
    const r = 8 - parseInt(sq[1], 10);
    return [r, f];
  }

  function rcToSq(r, f) {
    if (r < 0 || r > 7 || f < 0 || f > 7) return null;
    return FILES[f] + (8 - r);
  }

  function colorOf(piece) {
    if (!piece) return null;
    return piece === piece.toUpperCase() ? 'w' : 'b';
  }

  function typeOf(piece) {
    return piece ? piece.toLowerCase() : null;
  }

  function opposite(color) {
    return color === 'w' ? 'b' : 'w';
  }

  function cloneState(s) {
    return {
      board: s.board.map(row => row.slice()),
      turn: s.turn,
      castling: { wK: s.castling.wK, wQ: s.castling.wQ, bK: s.castling.bK, bQ: s.castling.bQ },
      ep: s.ep,
      halfmove: s.halfmove,
      fullmove: s.fullmove
    };
  }

  function parseFEN(fen) {
    const parts = fen.trim().split(/\s+/);
    const rows = parts[0].split('/');
    if (rows.length !== 8) throw new Error('Invalid FEN rows: ' + fen);
    const board = [];
    for (let r = 0; r < 8; r++) {
      const row = [];
      for (const ch of rows[r]) {
        if (ch >= '1' && ch <= '8') {
          for (let k = 0; k < parseInt(ch, 10); k++) row.push(null);
        } else {
          row.push(ch);
        }
      }
      if (row.length !== 8) throw new Error('Invalid FEN row width: ' + fen);
      board.push(row);
    }
    const turn = parts[1] === 'b' ? 'b' : 'w';
    const cStr = parts[2] || '-';
    const castling = {
      wK: cStr.includes('K'),
      wQ: cStr.includes('Q'),
      bK: cStr.includes('k'),
      bQ: cStr.includes('q')
    };
    const ep = parts[3] && parts[3] !== '-' ? parts[3] : null;
    const halfmove = parseInt(parts[4] || '0', 10) || 0;
    const fullmove = parseInt(parts[5] || '1', 10) || 1;
    return { board, turn, castling, ep, halfmove, fullmove };
  }

  function toFEN(s) {
    const rows = s.board.map(row => {
      let out = '', empty = 0;
      for (const cell of row) {
        if (!cell) empty++;
        else {
          if (empty) { out += empty; empty = 0; }
          out += cell;
        }
      }
      if (empty) out += empty;
      return out;
    });
    let c = '';
    if (s.castling.wK) c += 'K';
    if (s.castling.wQ) c += 'Q';
    if (s.castling.bK) c += 'k';
    if (s.castling.bQ) c += 'q';
    if (!c) c = '-';
    return `${rows.join('/')} ${s.turn} ${c} ${s.ep || '-'} ${s.halfmove} ${s.fullmove}`;
  }

  function findKing(s, color) {
    const target = color === 'w' ? 'K' : 'k';
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        if (s.board[r][f] === target) return [r, f];
      }
    }
    return null;
  }

  function isSquareAttacked(s, tr, tf, byColor) {
    const b = s.board;
    // Pawn attacks
    const pawnDir = byColor === 'w' ? 1 : -1; // rank index where attacking pawn sits
    const pr = tr + pawnDir;
    const pawnChar = byColor === 'w' ? 'P' : 'p';
    if (pr >= 0 && pr <= 7) {
      if (tf - 1 >= 0 && b[pr][tf - 1] === pawnChar) return true;
      if (tf + 1 <= 7 && b[pr][tf + 1] === pawnChar) return true;
    }

    // Knight attacks
    const nChar = byColor === 'w' ? 'N' : 'n';
    const nD = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, df] of nD) {
      const r = tr + dr, f = tf + df;
      if (r >= 0 && r <= 7 && f >= 0 && f <= 7 && b[r][f] === nChar) return true;
    }

    // King attacks
    const kChar = byColor === 'w' ? 'K' : 'k';
    for (let dr = -1; dr <= 1; dr++) {
      for (let df = -1; df <= 1; df++) {
        if (!dr && !df) continue;
        const r = tr + dr, f = tf + df;
        if (r >= 0 && r <= 7 && f >= 0 && f <= 7 && b[r][f] === kChar) return true;
      }
    }

    // Sliding: rook/queen
    const rChar = byColor === 'w' ? 'R' : 'r';
    const qChar = byColor === 'w' ? 'Q' : 'q';
    for (const [dr, df] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      let r = tr + dr, f = tf + df;
      while (r >= 0 && r <= 7 && f >= 0 && f <= 7) {
        const p = b[r][f];
        if (p) {
          if (p === rChar || p === qChar) return true;
          break;
        }
        r += dr; f += df;
      }
    }

    // Sliding: bishop/queen
    const bChar = byColor === 'w' ? 'B' : 'b';
    for (const [dr, df] of [[-1,-1],[-1,1],[1,-1],[1,1]]) {
      let r = tr + dr, f = tf + df;
      while (r >= 0 && r <= 7 && f >= 0 && f <= 7) {
        const p = b[r][f];
        if (p) {
          if (p === bChar || p === qChar) return true;
          break;
        }
        r += dr; f += df;
      }
    }
    return false;
  }

  function inCheck(s, color) {
    const k = findKing(s, color || s.turn);
    if (!k) return false;
    return isSquareAttacked(s, k[0], k[1], opposite(color || s.turn));
  }

  function applyMoveUnchecked(s, mv) {
    const next = cloneState(s);
    const [fr, ff] = sqToRC(mv.from);
    const [tr, tf] = sqToRC(mv.to);
    const piece = next.board[fr][ff];
    const pType = typeOf(piece);
    const pColor = colorOf(piece);
    const target = next.board[tr][tf];

    next.board[fr][ff] = null;

    // En passant capture
    if (pType === 'p' && mv.ep) {
      const capR = pColor === 'w' ? tr + 1 : tr - 1;
      next.board[capR][tf] = null;
    }

    // Move / promote
    if (mv.promo) {
      next.board[tr][tf] = pColor === 'w' ? mv.promo.toUpperCase() : mv.promo.toLowerCase();
    } else {
      next.board[tr][tf] = piece;
    }

    // Castling rook move
    if (pType === 'k' && mv.castle) {
      if (mv.castle === 'K') {
        next.board[tr][5] = next.board[tr][7];
        next.board[tr][7] = null;
      } else if (mv.castle === 'Q') {
        next.board[tr][3] = next.board[tr][0];
        next.board[tr][0] = null;
      }
    }

    // Update castling rights
    if (piece === 'K') { next.castling.wK = false; next.castling.wQ = false; }
    if (piece === 'k') { next.castling.bK = false; next.castling.bQ = false; }
    if (mv.from === 'h1' || mv.to === 'h1') next.castling.wK = false;
    if (mv.from === 'a1' || mv.to === 'a1') next.castling.wQ = false;
    if (mv.from === 'h8' || mv.to === 'h8') next.castling.bK = false;
    if (mv.from === 'a8' || mv.to === 'a8') next.castling.bQ = false;

    // Update en passant square
    next.ep = null;
    if (pType === 'p' && Math.abs(tr - fr) === 2) {
      next.ep = rcToSq((fr + tr) / 2, ff);
    }

    next.halfmove = (pType === 'p' || target || mv.ep) ? 0 : next.halfmove + 1;
    if (next.turn === 'b') next.fullmove += 1;
    next.turn = opposite(next.turn);
    return next;
  }

  function generatePseudoMoves(s, filterFrom) {
    const moves = [];
    const color = s.turn;
    const b = s.board;
    const push = (fr, ff, tr, tf, extra) => {
      moves.push(Object.assign({
        from: rcToSq(fr, ff),
        to: rcToSq(tr, tf),
        piece: b[fr][ff],
        capture: !!b[tr][tf] || !!(extra && extra.ep)
      }, extra));
    };

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const sq = rcToSq(r, f);
        if (filterFrom && sq !== filterFrom) continue;
        const p = b[r][f];
        if (!p || colorOf(p) !== color) continue;
        const t = typeOf(p);

        if (t === 'p') {
          const dir = color === 'w' ? -1 : 1;
          const startR = color === 'w' ? 6 : 1;
          const promoR = color === 'w' ? 0 : 7;
          const nr = r + dir;
          if (nr >= 0 && nr <= 7) {
            if (!b[nr][f]) {
              if (nr === promoR) {
                for (const pr of ['q','r','b','n']) push(r, f, nr, f, { promo: pr });
              } else {
                push(r, f, nr, f);
                if (r === startR && !b[r + 2 * dir][f]) push(r, f, r + 2 * dir, f);
              }
            }
            for (const df of [-1, 1]) {
              const nf = f + df;
              if (nf < 0 || nf > 7) continue;
              const tgt = b[nr][nf];
              if (tgt && colorOf(tgt) === opposite(color)) {
                if (nr === promoR) {
                  for (const pr of ['q','r','b','n']) push(r, f, nr, nf, { promo: pr });
                } else {
                  push(r, f, nr, nf);
                }
              } else if (s.ep && rcToSq(nr, nf) === s.ep) {
                push(r, f, nr, nf, { ep: true, capture: true });
              }
            }
          }
        } else if (t === 'n') {
          for (const [dr, df] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
            const nr = r + dr, nf = f + df;
            if (nr < 0 || nr > 7 || nf < 0 || nf > 7) continue;
            if (!b[nr][nf] || colorOf(b[nr][nf]) !== color) push(r, f, nr, nf);
          }
        } else if (t === 'b' || t === 'r' || t === 'q') {
          const dirs = [];
          if (t === 'b' || t === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
          if (t === 'r' || t === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
          for (const [dr, df] of dirs) {
            let nr = r + dr, nf = f + df;
            while (nr >= 0 && nr <= 7 && nf >= 0 && nf <= 7) {
              const tgt = b[nr][nf];
              if (!tgt) {
                push(r, f, nr, nf);
              } else {
                if (colorOf(tgt) !== color) push(r, f, nr, nf);
                break;
              }
              nr += dr; nf += df;
            }
          }
        } else if (t === 'k') {
          for (let dr = -1; dr <= 1; dr++) {
            for (let df = -1; df <= 1; df++) {
              if (!dr && !df) continue;
              const nr = r + dr, nf = f + df;
              if (nr < 0 || nr > 7 || nf < 0 || nf > 7) continue;
              if (!b[nr][nf] || colorOf(b[nr][nf]) !== color) push(r, f, nr, nf);
            }
          }
          // Castling
          const homeR = color === 'w' ? 7 : 0;
          if (r === homeR && f === 4 && !inCheck(s, color)) {
            const opp = opposite(color);
            if ((color === 'w' ? s.castling.wK : s.castling.bK) &&
                !b[homeR][5] && !b[homeR][6] &&
                b[homeR][7] === (color === 'w' ? 'R' : 'r') &&
                !isSquareAttacked(s, homeR, 5, opp) &&
                !isSquareAttacked(s, homeR, 6, opp)) {
              push(r, f, homeR, 6, { castle: 'K' });
            }
            if ((color === 'w' ? s.castling.wQ : s.castling.bQ) &&
                !b[homeR][3] && !b[homeR][2] && !b[homeR][1] &&
                b[homeR][0] === (color === 'w' ? 'R' : 'r') &&
                !isSquareAttacked(s, homeR, 3, opp) &&
                !isSquareAttacked(s, homeR, 2, opp)) {
              push(r, f, homeR, 2, { castle: 'Q' });
            }
          }
        }
      }
    }
    return moves;
  }

  function legalMoves(s, filterFrom) {
    return generatePseudoMoves(s, filterFrom).filter(mv => {
      const next = applyMoveUnchecked(s, mv);
      return !inCheck(next, s.turn);
    });
  }

  function moveToUCI(mv) {
    return mv.from + mv.to + (mv.promo || '');
  }

  function isCheckmate(s) {
    return inCheck(s, s.turn) && legalMoves(s).length === 0;
  }

  function isStalemate(s) {
    return !inCheck(s, s.turn) && legalMoves(s).length === 0;
  }

  function moveToSAN(s, mv) {
    if (mv.castle === 'K') {
      const n = applyMoveUnchecked(s, mv);
      return 'O-O' + (isCheckmate(n) ? '#' : inCheck(n, n.turn) ? '+' : '');
    }
    if (mv.castle === 'Q') {
      const n = applyMoveUnchecked(s, mv);
      return 'O-O-O' + (isCheckmate(n) ? '#' : inCheck(n, n.turn) ? '+' : '');
    }
    const t = typeOf(mv.piece);
    let out = '';
    if (t === 'p') {
      if (mv.capture) out += mv.from[0] + 'x';
      out += mv.to;
      if (mv.promo) out += '=' + mv.promo.toUpperCase();
    } else {
      out += t.toUpperCase();
      // Disambiguation
      const others = legalMoves(s).filter(m =>
        m.to === mv.to && typeOf(m.piece) === t && m.from !== mv.from
      );
      if (others.length) {
        if (others.some(m => m.from[0] === mv.from[0])) {
          if (others.some(m => m.from[1] === mv.from[1])) out += mv.from;
          else out += mv.from[1];
        } else {
          out += mv.from[0];
        }
      }
      if (mv.capture) out += 'x';
      out += mv.to;
    }
    const next = applyMoveUnchecked(s, mv);
    if (isCheckmate(next)) out += '#';
    else if (inCheck(next, next.turn)) out += '+';
    return out;
  }

  function applyUCI(s, uci) {
    const clean = String(uci || '').trim().toLowerCase();
    const from = clean.slice(0, 2);
    const to = clean.slice(2, 4);
    const promo = clean.length >= 5 ? clean[4] : undefined;
    const mv = legalMoves(s, from).find(m => m.to === to && (m.promo || '') === (promo || ''));
    if (!mv) return null;
    return { move: mv, san: moveToSAN(s, mv), state: applyMoveUnchecked(s, mv) };
  }

  // Custom Chai & Checkmate SVG Chess Pieces (warm ivory vs deep espresso)
  const PIECE_PATHS = {
    k: `<path d="M22.5 11.63V6M20 8h5" stroke-width="2" stroke-linecap="round"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" fill="none" class="detail"/>`,
    q: `<circle cx="6" cy="12" r="2.6"/><circle cx="14" cy="9" r="2.6"/><circle cx="22.5" cy="8" r="2.6"/><circle cx="31" cy="9" r="2.6"/><circle cx="39" cy="12" r="2.6"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11 38.5a35 35 1 0 0 23 0M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" class="detail"/>`,
    r: `<path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" class="detail"/>`,
    b: `<path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" fill="none" class="detail"/>`,
    n: `<path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="15.5" r="1.2" class="eye"/><path d="M9.5 25.5a.6.8 30 1 1-1 .4" fill="none" class="detail"/>`,
    p: `<path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/>`
  };

  function pieceSVG(piece, extraClass = '') {
    if (!piece) return '';
    const isWhite = colorOf(piece) === 'w';
    const t = typeOf(piece);
    const fill = isWhite ? '#FFF7E2' : '#32140D';
    const stroke = isWhite ? '#38150D' : '#210B07';
    const detailStroke = isWhite ? '#5C2C1B' : '#E5C690';
    const eyeFill = isWhite ? '#38150D' : '#F3D3A0';
    const body = PIECE_PATHS[t]
      .replace(/class="detail"/g, `stroke="${detailStroke}" stroke-width="1.35" stroke-linecap="round"`)
      .replace(/class="eye"/g, `fill="${eyeFill}" stroke="none"`);
    return `<svg class="piece-svg ${extraClass}" viewBox="0 0 45 45" xmlns="http://www.w3.org/2000/svg" fill="${fill}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-label="${isWhite ? 'White' : 'Black'} ${t}">${body}</svg>`;
  }

  window.CCChess = {
    FILES,
    sqToRC,
    rcToSq,
    colorOf,
    typeOf,
    opposite,
    parseFEN,
    toFEN,
    cloneState,
    findKing,
    inCheck,
    isCheckmate,
    isStalemate,
    legalMoves,
    applyMoveUnchecked,
    applyUCI,
    moveToUCI,
    moveToSAN,
    pieceSVG
  };
})();
