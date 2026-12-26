import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FieldContent, FieldLabel, FieldTitle } from "@/components/ui/field";

const Presets = () => {
    const presets = [
        { id: "one-minute", name: "1 min", value: 60, increment: 0 },
        { id: "two-minutes", name: "2 min", value: 120, increment: 0 },
        { id: "three-minutes", name: "3 min", value: 180, increment: 0 },
        { id: "five-minutes", name: "5 min", value: 300, increment: 0 },
        { id: "ten-minutes", name: "10 min", value: 600, increment: 0 },
        { id: "fifteen-minutes", name: "15 min", value: 900, increment: 0 },
        { id: "twenty-minutes", name: "20 min", value: 1200, increment: 0 },
        { id: "thirty-minutes", name: "30 min", value: 1800, increment: 0 },
        { id: "forty-five-minutes", name: "45 min", value: 2700, increment: 0 },
        { id: "sixty-minutes", name: "60 min", value: 3600, increment: 0 },
    ];
    return (
        <RadioGroup defaultValue="ten-minutes" aria-label="Timer Presets" className="grid w-full grid-cols-2 gap-3">
            {presets.map((preset) => (
                <FieldLabel key={preset.id} className="flex w-full min-w-28 items-center gap-3 rounded-lg border px-4 py-3 transition-colors hover:bg-accent [&:has([data-slot=radio-group-item][data-checked])]:border-primary [&:has([data-slot=radio-group-item][data-checked])]:bg-accent">
                    <RadioGroupItem value={preset.id} id={preset.id} data-value={preset.value} className="size-5" />
                    <FieldContent>
                        <FieldTitle>{preset.name}</FieldTitle>
                    </FieldContent>
                </FieldLabel>
            ))}
        </RadioGroup>
    )
}

export default Presets