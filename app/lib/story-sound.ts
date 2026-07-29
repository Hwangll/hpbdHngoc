"use client";

export type StorySoundEffect =
  | "seal"
  | "paper"
  | "stamp"
  | "fold"
  | "tap"
  | "switch"
  | "chime"
  | "gift"
  | "candle"
  | "restart";

export function playStorySound(effect: StorySoundEffect) {
  window.dispatchEvent(new CustomEvent<StorySoundEffect>("story-sfx", { detail: effect }));
}
