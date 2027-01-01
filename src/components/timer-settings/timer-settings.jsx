import { ArrowLeft, Plus, Settings } from "lucide-react"
import { useState } from "react";
import { Button } from "@/components/ui/button"
import Presets from "./presets"
import { Link, useNavigate } from "react-router"
import { useTimer } from "@/contexts/timer-context";

const TimerSettings = () => {
    const navigate = useNavigate();
    const { timerData, setTimerData, presetOptions } = useTimer();
    const [selectedPresetId, setSelectedPresetId] = useState(timerData.id);

    const handleStart = () => {
        const selectedPreset = presetOptions.find((preset) => preset.id === selectedPresetId);
        if (!selectedPreset) {
            throw new Error(`Unknown timer preset: ${selectedPresetId}`);
        }

        setTimerData(selectedPreset);
        navigate("/");
    };

    return (
        <div className="p-5">
            <div className="mb-10 flex justify-between items-center text-md font-bold">
                <div className="flex items-center gap-5">
                    <Link to="/">
                        <Button variant="ghost" size="icon" className="w-fit">
                            <ArrowLeft strokeWidth={3} />
                        </Button>
                    </Link> Time Controls
                </div>
                <Link to="/app-settings">
                    <Button variant="ghost" size="icon" className="w-fit">
                        <Settings strokeWidth={3} />
                    </Button>
                </Link>
            </div>
            <div className="w-full max-w-md flex flex-col justify-top gap-4">
                <div className="flex items-center justify-between">
                    <p className="text-sm">Presets</p>
                    <Link to="/new-custom-time">
                        <Button variant="outline" size="sm" className="font-normal">
                            <Plus data-icon="inline-start" /> New Custom Time
                        </Button>
                    </Link>
                </div>
                <Presets
                    presets={presetOptions}
                    value={selectedPresetId}
                    onValueChange={setSelectedPresetId}
                />
            </div>
            <Button
                variant="default"
                onClick={handleStart}
                className="absolute bottom-0 left-1/2 h-12 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 mb-5 font-bold text-lg"
            >
                Start
            </Button>
        </div>
    )
}

export default TimerSettings
