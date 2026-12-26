import { ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FieldLabel, FieldContent, FieldTitle } from "@/components/ui/field";
import { Link } from "react-router";

const AppSettings = () => {
    const colors = [
        { id: "sage-emerald", name: "Sage Emerald", value: "#3b8068" },
        { id: "deep-teal", name: "Deep Teal", value: "#4d7e7c" },
        { id: "moss-olive", name: "Moss Olive", value: "#7d804c" },
        { id: "warm-amber", name: "Warm Amber", value: "#b38e3d" },
        { id: "burnt-sienna", name: "Burnt Sienna", value: "#a96343" },
        { id: "coral-rose", name: "Coral Rose", value: "#b85b5f" },
        { id: "dusty-rose", name: "Dusty Rose", value: "#b35e87" },
        { id: "smoky-lilac", name: "Smoky Lilac", value: "#9277a0" },
        { id: "muted-iris", name: "Muted Iris", value: "#7663b5" },
        { id: "slate-blue", name: "Slate Blue", value: "#5276ac" },
    ];

    return (
        <div className="p-5">
            <div className="mb-10 flex justify-between items-center text-md font-bold">
                <div className="flex items-center gap-5">
                    <Link to="/timer-controls">
                        <Button variant="ghost" size="icon" className="w-fit">
                            <ArrowLeft strokeWidth={3} />
                        </Button>
                    </Link>
                    App Settings
                </div>
            </div>
            <div className="w-full max-w-md flex flex-col justify-top gap-4">
                <p className="text-sm col-span-2">Theme Color</p>
                <RadioGroup defaultValue="sage-emerald" aria-label="Theme Color" className="grid w-full grid-cols-2 gap-3">
                    {colors.map((color) => {
                        return (
                            <FieldLabel key={color.id}
                                style={{ backgroundColor: color.value }}
                                className="flex w-full min-w-28 items-center gap-3 rounded-lg border p-4 transition-colors [&:has([data-slot=radio-group-item][data-checked])]:border-primary [&:has([data-slot=radio-group-item][data-checked])]:bg-accent">
                                <RadioGroupItem
                                    value={color.id}
                                    id={color.id}
                                    data-value={color.value}
                                    icon={Check}
                                />
                                <FieldContent>
                                    <FieldTitle>{color.name}</FieldTitle>
                                </FieldContent>
                            </FieldLabel>
                        )
                    })}
                </RadioGroup>
            </div>
        </div>
    )
}

export default AppSettings
