import { useState } from "react";
import presets from "@/components/timer-settings/preset-options";
import { TimerContext } from "@/contexts/timer-context";

const defaultTimer = presets.find((preset) => preset.id === "ten-minutes");
if (!defaultTimer) {
  throw new Error("The default timer preset is missing.");
}

export function TimerProvider({ children }) {
  const [timerData, setTimerData] = useState(defaultTimer);

  return (
    <TimerContext.Provider value={{ timerData, setTimerData }}>
      {children}
    </TimerContext.Provider>
  );
}
