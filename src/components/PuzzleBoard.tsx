"use client";

import { useState } from "react";
import type { Puzzle } from "@/lib/puzzles";

const FILES = "abcdefgh";
const GLYPH: Record<string, string> = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const NAMES: Record<string, string> = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" };

type Status = "idle" | "wrong" | "solved";

export function PuzzleBoard({ puzzle, dark = false }: { puzzle: Puzzle; dark?: boolean }) {
  const [position, setPosition] = useState(puzzle.position);
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [last, setLast] = useState<{ from: string; to: string } | null>(null);

  const reset = () => {
    setPosition(puzzle.position);
    setSelected(null);
    setStatus("idle");
    setLast(null);
  };

  const play = (from: string, to: string) => {
    const next = { ...position, [to]: position[from] };
    delete next[from];
    setPosition(next);
    setLast({ from, to });
    setSelected(null);
  };

  const onSquare = (sq: string) => {
    if (status === "solved") return;
    const piece = position[sq];
    if (piece && piece === piece.toUpperCase()) {
      setSelected(sq === selected ? null : sq);
      if (status === "wrong") setStatus("idle");
      return;
    }
    if (!selected) return;
    if (selected === puzzle.solution.from && sq === puzzle.solution.to) {
      play(selected, sq);
      setStatus("solved");
    } else {
      setStatus("wrong");
      setSelected(null);
    }
  };

  const showAnswer = () => {
    reset();
    play(puzzle.solution.from, puzzle.solution.to);
    setStatus("solved");
  };

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,420px)_1fr] md:items-center">
      <div
        role="grid"
        aria-label={`Chessboard: ${puzzle.prompt}`}
        className="grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-xl border-[6px] border-navy-900 shadow-2xl"
      >
        {Array.from({ length: 64 }, (_, i) => {
          const rank = 8 - Math.floor(i / 8);
          const file = FILES[i % 8];
          const sq = `${file}${rank}`;
          const piece = position[sq];
          const light = (Math.floor(i / 8) + (i % 8)) % 2 === 0;
          const isWhite = piece && piece === piece.toUpperCase();
          const hl = selected === sq ? "ring-4 ring-inset ring-gold" : last && (last.from === sq || last.to === sq) ? "after:absolute after:inset-0 after:bg-gold/40" : "";
          return (
            <button
              key={sq}
              type="button"
              role="gridcell"
              onClick={() => onSquare(sq)}
              aria-label={`${sq}${piece ? `, ${isWhite ? "white" : "black"} ${NAMES[piece.toLowerCase()]}` : ""}`}
              className={`relative flex items-center justify-center ${light ? "bg-board-light" : "bg-board-dark"} ${hl}`}
            >
              {i % 8 === 0 && <span className={`absolute left-1 top-0.5 text-[10px] font-bold ${light ? "text-board-dark" : "text-board-light"}`}>{rank}</span>}
              {rank === 1 && <span className={`absolute bottom-0.5 right-1 text-[10px] font-bold ${light ? "text-board-dark" : "text-board-light"}`}>{file}</span>}
              {piece && (
                <span
                  className={`relative z-10 select-none text-[clamp(1.5rem,7.5vw,2.9rem)] leading-none ${
                    isWhite ? "piece-white" : "piece-black"
                  }`}
                >
                  {GLYPH[piece.toLowerCase()]}{"\uFE0E"}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className={dark ? "text-white" : "text-navy"}>
        <p className={`text-sm font-bold uppercase tracking-[0.14em] ${dark ? "text-gold" : "text-gold-700"}`}>
          {puzzle.level} · {puzzle.title}
        </p>
        <p className="mt-2 font-display text-3xl font-bold">{puzzle.prompt}</p>
        <p className={`mt-3 ${dark ? "text-white/75" : "text-ink-soft"}`}>Tap a white piece, then tap the square it should move to.</p>
        <div aria-live="polite" className="mt-5 min-h-24">
          {status === "solved" && (
            <div className="rounded-2xl bg-emerald-500/15 p-4">
              <p className="font-bold text-emerald-600">
                <span className={dark ? "text-emerald-300" : ""}>Checkmate! {puzzle.solution.san}</span>
              </p>
              <p className={`mt-1 text-sm leading-relaxed ${dark ? "text-white/80" : "text-ink-soft"}`}>{puzzle.explanation}</p>
            </div>
          )}
          {status === "wrong" && (
            <div className="rounded-2xl bg-rose-500/15 p-4">
              <p className={`font-bold ${dark ? "text-rose-300" : "text-rose-700"}`}>Not quite. Look for a move that gives check!</p>
            </div>
          )}
        </div>
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="button" onClick={showAnswer} className="btn-gold px-5 py-3 text-sm">
            Show the answer
          </button>
          <button type="button" onClick={reset} className={`${dark ? "btn-ghost-light" : "btn-outline"} px-5 py-3 text-sm`}>
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
