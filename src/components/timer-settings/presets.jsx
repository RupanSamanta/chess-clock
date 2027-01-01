import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FieldContent, FieldLabel, FieldTitle } from "@/components/ui/field";
import presets from "./preset-options";

const Presets = ({ value, onValueChange }) => {
    return (
        <RadioGroup
            value={value}
            onValueChange={onValueChange}
            aria-label="Timer Presets"
            className="grid w-full grid-cols-2 gap-3"
        >
            {presets.map((preset) => (
                <FieldLabel key={preset.id} className="flex w-full min-w-28 items-center gap-3 rounded-lg border px-4 py-3 transition-colors hover:bg-accent [&:has([data-slot=radio-group-item][data-checked])]:border-primary [&:has([data-slot=radio-group-item][data-checked])]:bg-accent">
                    <RadioGroupItem value={preset.id} id={preset.id} data-value={preset.duration} className="size-5" />
                    <FieldContent>
                        <FieldTitle>{preset.label}</FieldTitle>
                    </FieldContent>
                </FieldLabel>
            ))}
        </RadioGroup>
    )
}

export default Presets