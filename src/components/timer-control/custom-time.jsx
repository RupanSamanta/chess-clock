import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldSeparator, FieldSet } from "@/components/ui/field";
import { Link } from "react-router";

const TimeField = ({ id, label }) => {
    const [minute, setMinute] = useState("");
    const [second, setSecond] = useState("");

    const validateTimeInput = (value, max) => {
        const numericValue = value.replace(/\D/g, "").slice(0, 2);
        if (numericValue === "") return "";
        return Math.min(Number(numericValue), max).toString();
    }

    return (<Field orientation="horizontal">
        <FieldLabel htmlFor={`${id}-minute`}>{label}</FieldLabel>
        <div className="flex items-center gap-2">
            <Input
                type="text"
                id={`${id}-minute`}
                placeholder="00"
                inputMode="numeric"
                maxLength="2"
                onChange={(e) => setMinute(validateTimeInput(e.target.value, 99))}
                onBlur={() => setMinute((value) => value.padStart(2, "0"))}
                value={minute}
                className="text-sm w-10 text-center"
            />
            <span>:</span>
            <Input
                type="text"
                id={`${id}-second`}
                placeholder="00"
                inputMode="numeric"
                maxLength="2"
                onChange={(e) => setSecond(validateTimeInput(e.target.value, 59))}
                onBlur={() => setSecond((value) => value.padStart(2, "0"))}
                value={second}
                className="text-sm w-10 text-center"
            />
        </div>
    </Field>)
}

const CustomTime = () => {
    return (
        <div className="p-5">
            <div className="mb-10 flex justify-between items-center text-md font-bold">
                <div className="flex items-center gap-5">
                    <Link to="/timer-controls">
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
                        className="text-sm"
                    />
                </Field>
                <TimeField id="timer-time" label="Time" />
                <FieldSeparator />
                <TimeField id="timer-increment" label="Increment" />
            </FieldSet>
            <Button variant="default" className="absolute bottom-0 left-1/2 h-12 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 mb-5 font-bold text-lg">
                Save
            </Button>
        </div>
    )
}

export default CustomTime