/* ============================================================================
   CHAI & CHECKMATE — Curated Chess Courses Library
   Structured courses across Beginner, Club, Intermediate & Advanced levels.
   Co-Founders, Moderators & Collaborators can add/edit/remove courses & lessons!
   ============================================================================ */

window.CCDefaultCourses = [
  {
    id: 'course-opening-fundamentals',
    title: 'Opening Principles Over a Cup of Chai',
    category: 'Openings',
    level: 'Beginner',
    instructor: 'Venom & Club Mentors',
    duration: '4 Lessons • 35 min',
    summary: 'Stop memorizing traps blindly and master the three timeless rules that give you a healthy, active position in every opening.',
    fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
    lessons: [
      {
        id: 'l1',
        title: '1. Fight for the Center (e4, d4, e5, d5)',
        duration: '8 min',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        body: 'The center squares (d4, e4, d5, e5) act like crossroads: pieces placed there reach both flanks effortlessly. Start by planting a pawn in the center and challenging your opponent’s pawns before launching wing attacks.',
        takeaways: [
          'Open with 1.e4 or 1.d4 to grab central space and free your bishops.',
          'Avoid pushing both edge pawns (a/h) or weakening f2/f7 early.',
          'Every pawn move creates permanent strengths AND weaknesses.'
        ]
      },
      {
        id: 'l2',
        title: '2. Develop Knights & Bishops With Purpose',
        duration: '10 min',
        fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',
        body: 'Move each minor piece once before moving the same piece twice. Knights usually love f3/c3 (or f6/c6), eyeing the center immediately. Bringing your queen out too early invites your opponent to develop with tempo.',
        takeaways: [
          'Knights before bishops is a reliable practical guideline.',
          'Aim for rapid development rather than chasing isolated pawns.',
          'Don’t bring the queen out prematurely unless there is a concrete tactical point.'
        ]
      },
      {
        id: 'l3',
        title: '3. Castle Early for King Safety',
        duration: '9 min',
        fen: 'r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 0 7',
        body: 'An uncastled king stuck in the center becomes a magnet for tactics along the e- and d-files. Castle within your first 6–8 moves to tuck your king behind pawns AND activate your rook simultaneously.',
        takeaways: [
          'Open the center only AFTER your king is safely castled.',
          'If your opponent leaves their king in the center, open files swiftly!',
          'Avoid unnecessary pawn pushes in front of your castled king.'
        ]
      },
      {
        id: 'l4',
        title: '4. Connecting the Rooks & Starting a Plan',
        duration: '8 min',
        fen: 'r2q1rk1/ppp2ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPP2PPP/R2Q1RK1 w - - 4 9',
        body: 'The opening officially ends once your minor pieces are developed, your king is castled, and your rooks see each other on the back rank. Now place your rooks on open or soon-to-be-open files.',
        takeaways: [
          'Check: Are all minor pieces developed? Is my king castled? Are my rooks connected?',
          'Identify candidate central breaks (like d4 or c3+d4 for White).',
          'Transition smoothly into middlegame calculation!'
        ]
      }
    ]
  },
  {
    id: 'course-tactical-vision',
    title: 'Sharp Tactics: Forks, Pins & Skewers',
    category: 'Tactics',
    level: 'Club',
    instructor: 'Chai & Checkmate MODs',
    duration: '4 Lessons • 40 min',
    summary: 'Build the pattern-recognition toolkit that decides 80% of rapid and blitz club games — including our nightly 3+0 arenas.',
    fen: '6k1/5ppp/2q5/5N2/8/8/5PPP/6K1 w - - 0 1',
    lessons: [
      {
        id: 'l1',
        title: '1. Checks, Captures & Threats (CCT)',
        duration: '9 min',
        fen: '3r2k1/5ppp/8/8/8/1Q6/5PPP/3R2K1 w - - 0 1',
        body: 'Before playing any quiet move, run the CCT scan every single turn: (1) Checks, (2) Captures, (3) Threats. Forcing moves narrow down your opponent’s replies and immediately expose loose pieces.',
        takeaways: [
          'Always ask: "What are my opponent’s checks, captures, and threats?" too.',
          'Forcing moves often turn vague positions into immediate tactical wins.',
          'LPDO: Loose Pieces Drop Off — count undefended enemy pieces!'
        ]
      },
      {
        id: 'l2',
        title: '2. Knight Forks & Royal Families',
        duration: '10 min',
        fen: '6k1/5ppp/2q5/5N2/8/8/5PPP/6K1 w - - 0 1',
        body: 'Because knights jump in an L-shape and cannot be blocked, they are the deadliest forking pieces on the board. Always notice when two valuable enemy pieces sit on the same color squares!',
        takeaways: [
          'A knight ALWAYS attacks squares of the opposite color from the square it stands on.',
          'If king and queen share a square color, watch for knight forks!',
          'Defend against forks by denying outpost squares or moving a piece off the shared color.'
        ]
      },
      {
        id: 'l3',
        title: '3. Absolute & Relative Pins',
        duration: '10 min',
        fen: 'r2qkb1r/ppp2ppp/2np4/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5',
        body: 'A pin paralyzes a piece so it cannot move without exposing a king (absolute pin) or a more valuable piece (relative pin). Remember the golden rule: put pressure on pinned pieces — PP on the PP!',
        takeaways: [
          'Attack pinned pieces with pawns whenever possible — pawns win material cleanly.',
          'Beware counter-tactics like Légal’s Mate before trusting a relative pin.',
          'Break pins with prophylaxis (h3, Be2, Bd7) or counter-checks.'
        ]
      },
      {
        id: 'l4',
        title: '4. Skewers & Discovered Attacks',
        duration: '11 min',
        fen: '3q2k1/5ppp/8/8/8/3B4/5PPP/3R2K1 w - - 0 1',
        body: 'A skewer is the reverse of a pin: the more valuable piece stands in front and must step aside, letting you capture the piece behind it. Discovered attacks unleash hidden power along files and diagonals.',
        takeaways: [
          'Keep kings, queens, and rooks aligned with bishops/rooks at your own risk.',
          'A discovered check is especially brutal because the moving piece gets a free turn!',
          'Practice these exact patterns inside our Puzzles Arena!'
        ]
      }
    ]
  },
  {
    id: 'course-endgame-essentials',
    title: 'Must-Know Endgame Conversions',
    category: 'Endgames',
    level: 'Intermediate',
    instructor: 'xCr3p',
    duration: '3 Lessons • 38 min',
    summary: 'Turn winning edges into full tournament points. Master opposition, key squares, pawn breakthroughs, and rook activity.',
    fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
    lessons: [
      {
        id: 'l1',
        title: '1. King Opposition & Key Squares',
        duration: '12 min',
        fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
        body: 'In king-and-pawn endgames, your king is an attacking heavyweight. Lead with the king — seizing the 6th rank in front of your pawn guarantees victory regardless of who holds the opposition.',
        takeaways: [
          'Direct opposition means facing kings with exactly one square between them.',
          'Never push the pawn blindly onto the 6th/7th rank if it lets the enemy king hold the front square.',
          'Practice "Key Squares" to convert +1 pawn endgames effortlessly.'
        ]
      },
      {
        id: 'l2',
        title: '2. Rook Behind Passed Pawns',
        duration: '13 min',
        fen: '6k1/1p3pp1/7p/8/8/8/1P3PPP/4R1K1 w - - 0 1',
        body: 'Tarrasch’s famous rule holds true in almost every game: place your rook behind passed pawns — both your own AND your opponent’s! An active rook frequently compensates for being a pawn down.',
        takeaways: [
          'Rooks on the 7th rank ("pigs on the 7th") paralyze enemy pawns and kings.',
          'Cut off the opponent’s king with your rook when promoting a passed pawn.',
          'In rook endgames, activity usually beats clinging passively to one extra pawn.'
        ]
      },
      {
        id: 'l3',
        title: '3. Avoiding Stalemate Blunders',
        duration: '13 min',
        fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
        body: 'Nothing stings more in a Rapid Swiss or Blitz Arena than throwing away a completely won game to stalemate. In time trouble, always verify the enemy king has a legal move OR deliver check.',
        takeaways: [
          'Check! Every time the opponent has few pieces left, pause for 1 second before moving.',
          'When promoting with a queen already on the board, give checks to avoid accidental stalemate.',
          'Against lone king, box in with the knight’s distance until the finishing checkmate.'
        ]
      }
    ]
  },
  {
    id: 'course-middlegame-strategy',
    title: 'Middlegame Planning & Pawn Structures',
    category: 'Strategy',
    level: 'Advanced',
    instructor: 'xCr3p',
    duration: '3 Lessons • 45 min',
    summary: 'Bridge the gap between club tactics and 2000+ positional mastery by reading pawn skeletons, outposts, and prophylaxis.',
    fen: 'r2q1rk1/ppp2ppp/2n1bn2/3pp3/1bPP4/2N1PN2/PP3PPP/R1BQKB1R w KQ - 0 7',
    lessons: [
      {
        id: 'l1',
        title: '1. Reading the Pawn Skeleton',
        duration: '15 min',
        fen: 'r2q1rk1/ppp2ppp/2n1bn2/3pp3/1bPP4/2N1PN2/PP3PPP/R1BQKB1R w KQ - 0 7',
        body: 'Philidor called pawns the soul of chess. Before moving pieces, ask where the pawn chain points: usually you attack on the side where your pawns point and defend where your opponent’s pawns point.',
        takeaways: [
          'Identify backward pawns, isolated pawns, and potential pawn breaks.',
          'Closed centers favor knights and flank pawn storms; open centers favor bishops.',
          'Trade off your "bad" bishop (blocked by your own pawns) whenever practical.'
        ]
      },
      {
        id: 'l2',
        title: '2. Creating & Exploiting Outposts',
        duration: '14 min',
        fen: 'r2qk2r/pp3ppp/2n5/4p3/4P3/2N2N2/PPP2PPP/R2QK2R w KQkq - 0 1',
        body: 'An outpost is a square — typically on the 4th, 5th, or 6th rank — that cannot be attacked by enemy pawns. A knight anchored on a central outpost often outperforms an entire rook.',
        takeaways: [
          'Look for holes created when your opponent pushes flanking pawns too far.',
          'Use pawns and rooks to reinforce your outpost piece permanently.',
          'Eliminate the enemy piece contesting your dream outpost square.'
        ]
      },
      {
        id: 'l3',
        title: '3. Prophylactic Thinking ("What Do They Want?")',
        duration: '16 min',
        fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/3P3P/2NB1N2/PPP2PP1/R1BQ1RK1 w - - 0 10',
        body: 'Strong players don’t just execute their own plan — they calmly stop the opponent’s best idea before it ever becomes dangerous. Combine prophylaxis with concrete tactical checks.',
        takeaways: [
          'Before committing to an attack, ask: "What is my opponent’s single strongest move next turn?"',
          'Small preventative moves (like h3, a4, or Re1) often win games quietly.',
          'Calculate sharp attacks only once your own weaknesses are secured.'
        ]
      }
    ]
  }
];
