import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldSeparator, FieldSet } from "@/components/ui/field";
import { Link, useNavigate } from "react-router";
import { useTimer } from "@/contexts/timer-context";

let fallbackPresetId = 0;

const createPresetId = () => {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
        return `custom-${crypto.randomUUID()}`;
    }

    return Date.now() + "-" + fallbackPresetId++;
};

const TimeField = ({ id, label, value, onChange }) => {
    const validateTimeInput = (value, max) => {
        const numericValue = value.replace(/\D/g, "").slice(0, 2);
        if (numericValue === "") return "";
        return Math.min(Number(numericValue), max).toString();
    }

    return (
        <Field orientation="horizontal">
            <FieldLabel htmlFor={`${id}-minute`}>{label}</FieldLabel>
            <div className="flex items-center gap-2">
                <Input
                    type="text"
                    id={`${id}-minute`}
                    placeholder="00"
                    inputMode="numeric"
                    maxLength="2"
                    onChange={(e) => onChange({ ...value, minute: validateTimeInput(e.target.value, 99) })}
                    onBlur={() => onChange({ ...value, minute: value.minute.padStart(2, "0") })}
                    value={value.minute}
                    className="text-sm w-10 text-center"
                />
                <span>:</span>
                <Input
                    type="text"
                    id={`${id}-second`}
                    placeholder="00"
                    inputMode="numeric"
                    maxLength="2"
                    onChange={(e) => onChange({ ...value, second: validateTimeInput(e.target.value, 59) })}
                    onBlur={() => onChange({ ...value, second: value.second.padStart(2, "0") })}
                    value={value.second}
                    className="text-sm w-10 text-center"
                />
            </div>
        </Field>)
}

const CustomTime = () => {
    const navigate = useNavigate();
    const { addPreset } = useTimer();
    const [name, setName] = useState("");
    const [time, setTime] = useState({ minute: "", second: "" });
    const [increment, setIncrement] = useState({ minute: "", second: "" });
    const duration = Number(time.minute || 0) * 60 + Number(time.second || 0);
    const incrementSeconds = Number(increment.minute || 0) * 60 + Number(increment.second || 0);
    const canSave = name.trim() !== "" && time.minute !== "" && time.second !== "" && duration > 0;

    const handleSave = () => {
        if (!canSave) return;

        addPreset({
            id: createPresetId(),
            label: name.trim(),
            duration,
            increment: incrementSeconds,
        });
        navigate("/timer-settings");
    };

    return (
        <div className="p-5">
            <div className="mb-10 flex justify-between items-center text-md font-bold">
                <div className="flex items-center gap-5">
                    <Link to="/timer-settings">
                        <Button variant="ghost" size="icon" className="w-fit">
                            <ArrowLeft strokeWidth={3} />
                        </Button>
                    </Link> Custom Time
                </div>
            </div>
            <FieldSet>
                <Field className="mb-3">
                    <FieldLabel htmlFor="timer-name">Name</FieldLabel>
                    <Input type="text"
                        id="timer-name"
                        placeholder="New Timer Name"
                        maxLength="100"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="text-sm"
                    />
                </Field>
                <TimeField id="timer-time" label="Time" value={time} onChange={setTime} />
                <FieldSeparator />
                <TimeField id="timer-increment" label="Increment" value={increment} onChange={setIncrement} />
            </FieldSet>
            <Button
                variant="default"
                onClick={handleSave}
                disabled={!canSave}
                className="absolute bottom-0 left-1/2 h-12 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 mb-5 font-bold text-lg"
            >
                Save
            </Button>
        </div>
    )
}

export default CustomTime