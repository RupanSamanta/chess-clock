import { Button } from "@/components/ui/button";
import { Pause, Play, RotateCw, TimerIcon, Volume2Icon } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertDialogMedia } from "@/components/ui/alert-dialog";
import { Link } from "react-router";

const TimerControl = ({ handleReset, handleTogglePlayback, isRunning, canTogglePlayback }) => {
    const handleResetTrigger = () => {
        if (isRunning) handleTogglePlayback();
    };

    return (
        <div className="grid grid-cols-4 place-items-center p-4">
            <AlertDialog>
                <AlertDialogTrigger render={<Button variant="ghost" className="size-10" onClick={handleResetTrigger}><RotateCw className="size-6" /></Button>} />
                <AlertDialogContent size="sm">
                    <AlertDialogHeader>
                        <AlertDialogMedia>
                            <RotateCw />
                        </AlertDialogMedia>
                        <AlertDialogTitle>Reset Timer?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will reset the timer to its initial state.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleReset}>
                            Reset
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <Button
                variant="ghost"
                className="size-10"
                onClick={handleTogglePlayback}
                disabled={!canTogglePlayback}
                aria-label={isRunning ? "Pause timer" : "Resume timer"}
            >
                {isRunning ? <Pause className="size-6" /> : <Play className="size-6" />}
            </Button>
            <Link to="/timer-settings">
                <Button variant="ghost" 
                    className="size-10"
                    onClick={handleResetTrigger}
                >
                    <TimerIcon className="size-6" />
                </Button>
            </Link>
            <Button variant="ghost" size="icon-lg">
                <Volume2Icon className="size-6" />
            </Button>
        </div>
    )
}

export default TimerControl
