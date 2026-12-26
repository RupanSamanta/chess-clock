import { BrowserRouter, Route, Routes } from "react-router";
import AppSettings from "@/components/app-settings/settings";
import TimerControl from "@/components/timer-control/controls";
import CustomTime from "@/components/timer-control/custom-time";
import Timer from "@/components/timer/timer";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Timer />} />
        <Route path="/timer-controls" element={<TimerControl />} />
        <Route path="/settings" element={<AppSettings />} />
        <Route path="/new-custom-time" element={<CustomTime />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
