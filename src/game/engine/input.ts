import { useCallback, useEffect, useMemo, useRef } from "react";
import { KEYMAP } from "@/game/config";
import type { InputSnapshot, PlayerInput } from "@/game/types";

interface KeyboardController {
  getSnapshot: () => InputSnapshot;
  clearTransient: () => void;
}

function mapInput(pressed: Set<string>, justPressed: Set<string>, player: keyof typeof KEYMAP): PlayerInput {
  const keys = KEYMAP[player];
  return {
    left: pressed.has(keys.left),
    right: pressed.has(keys.right),
    jump: justPressed.has(keys.jump),
    attack: justPressed.has(keys.attack),
    guard: pressed.has(keys.guard),
  };
}

export function useKeyboardControls(): KeyboardController {
  const pressedRef = useRef(new Set<string>());
  const justPressedRef = useRef(new Set<string>());

  useEffect(() => {
    const trackedKeys = new Set<string>([
      ...Object.values(KEYMAP.p1),
      ...Object.values(KEYMAP.p2),
      "KeyR",
    ]);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!trackedKeys.has(event.code)) {
        return;
      }
      event.preventDefault();
      if (!pressedRef.current.has(event.code)) {
        justPressedRef.current.add(event.code);
      }
      pressedRef.current.add(event.code);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (!trackedKeys.has(event.code)) {
        return;
      }
      event.preventDefault();
      pressedRef.current.delete(event.code);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  const getSnapshot = useCallback((): InputSnapshot => {
    const pressed = pressedRef.current;
    const justPressed = justPressedRef.current;
    return {
      p1: mapInput(pressed, justPressed, "p1"),
      p2: mapInput(pressed, justPressed, "p2"),
    };
  }, []);

  const clearTransient = useCallback(() => {
    justPressedRef.current.clear();
  }, []);

  return useMemo(
    () => ({ getSnapshot, clearTransient }),
    [clearTransient, getSnapshot],
  );
}
