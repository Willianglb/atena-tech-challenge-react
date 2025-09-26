import { useEffect } from "react";
import { AppState, AppStateStatus } from "react-native";

export function useAppForeground(callback: () => void) {
  useEffect(() => {
    const sub = AppState.addEventListener("change", (state: AppStateStatus) => {
      if (state === "active") callback();
    });
    return () => sub.remove();
  }, [callback]);
}
