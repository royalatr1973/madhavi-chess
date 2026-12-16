/** Pieces use FEN letters: uppercase White, lowercase Black. Squares are like "e4". */
export type Puzzle = {
  id: string;
  title: string;
  level: "Easy" | "Medium";
  prompt: string;
  position: Record<string, string>;
  solution: { from: string; to: string; san: string };
  explanation: string;
};

export const puzzles: Puzzle[] = [
  {
    id: "queen-takes",
    title: "The greedy rook",
    level: "Easy",
    prompt: "White to move and checkmate in one.",
    position: { a8: "k", g8: "r", a7: "p", b7: "p", g6: "Q", h2: "R", g1: "K" },
    solution: { from: "g6", to: "g8", san: "Qxg8#" },
    explanation:
      "The queen takes the rook on g8 and gives check along the back row. The black king is boxed in by its own pawns, so it is checkmate.",
  },
  {
    id: "back-rank",
    title: "Back-row trap",
    level: "Easy",
    prompt: "White to move and checkmate in one.",
    position: { g8: "k", f7: "p", g7: "p", h7: "p", e1: "R", g1: "K", f2: "P", g2: "P", h2: "P" },
    solution: { from: "e1", to: "e8", san: "Re8#" },
    explanation:
      "The rook slides all the way to e8. The black king cannot step forward because its own pawns are in the way: a classic back-row checkmate.",
  },
  {
    id: "smothered",
    title: "The jumping knight",
    level: "Medium",
    prompt: "White to move and checkmate in one.",
    position: { h8: "k", g8: "r", g7: "p", h7: "p", g5: "N", g1: "K", f2: "P", g2: "P", h2: "P" },
    solution: { from: "g5", to: "f7", san: "Nf7#" },
    explanation:
      "The knight jumps to f7 and checks the king. The king is surrounded by its own pieces and nothing can take the knight. This is called a smothered mate.",
  },
];
