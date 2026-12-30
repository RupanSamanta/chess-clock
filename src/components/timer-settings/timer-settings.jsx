import { ArrowLeft, Plus, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import Presets from "./presets"
import { Link } from "react-router"

const TimerSettings = () => {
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
                <Presets />
            </div>
            <Button variant="default" className="absolute bottom-0 left-1/2 h-12 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 mb-5 font-bold text-lg">
                Start
            </Button>
        </div>
    )
}

export default TimerSettings
