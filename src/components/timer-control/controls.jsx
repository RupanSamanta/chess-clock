import { ArrowLeft, Plus, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import Presets from "./presets"

const TimerControl = () => {
    return (
        <div className="p-5">
            <div className="mb-10 flex justify-between items-center text-md font-bold">
                <div className="flex items-center gap-5">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft strokeWidth={3} />
                    </Button> Time Controls
                </div>
                <Button variant="ghost" size="icon"><Settings /></Button>
            </div>
            <div className="w-full max-w-md flex flex-col justify-top gap-4">
                <div className="flex items-center justify-between">
                    <p className="text-sm">Presets</p>
                    <Button variant="outline" size="sm" className="font-normal">
                        <Plus data-icon="inline-start"/> New Custom Time
                    </Button>
                </div>
                <Presets />
            </div>
            <Button variant="default" className="absolute bottom-0 left-1/2 h-12 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 font-bold text-lg">
                Start
            </Button>
        </div>
    )
}

export default TimerControl
