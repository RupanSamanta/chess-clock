import { BrowserRouter, Route, Routes } from "react-router";
import AppSettings from "@/components/app-settings/app-settings";
import TimerSettings from "@/components/timer-settings/timer-settings";
import CustomTime from "@/components/timer-settings/custom-time";
import Timer from "@/components/timer/timer";
import { ThemeProvider } from "@/contexts/theme-provider";
import { TimerProvider } from "@/contexts/timer-provider";

function App() {
  return (
    <ThemeProvider>
      <TimerProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Timer />} />
            <Route path="/timer-settings" element={<TimerSettings />} />
            <Route path="/app-settings" element={<AppSettings />} />
            <Route path="/new-custom-time" element={<CustomTime />} />
          </Routes>
        </BrowserRouter>
      </TimerProvider>
    </ThemeProvider>
  )
}

export default App
