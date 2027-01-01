import { useContext } from "react";
import { ArrowLeft, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FieldLabel, FieldContent, FieldTitle } from "@/components/ui/field";
import { Link } from "react-router";
import { ThemeContext } from "@/contexts/theme-context";
import colors from "./colors";

const AppSettings = () => {
    const theme = useContext(ThemeContext);
    if (!theme) {
        throw new Error("AppSettings must be rendered within a ThemeProvider");
    }
    const { themeColor, setThemeColor } = theme;

    return (
        <div className="p-5">
            <div className="mb-10 flex justify-between items-center text-md font-bold">
                <div className="flex items-center gap-5">
                    <Link to="/timer-settings">
                        <Button variant="ghost" size="icon" className="w-fit">
                            <ArrowLeft strokeWidth={3} />
                        </Button>
                    </Link>
                    App Settings
                </div>
            </div>
            <div className="w-full max-w-md flex flex-col justify-top gap-4">
                <p className="text-sm col-span-2">Theme Color</p>
                <RadioGroup
                    value={themeColor.id}
                    onValueChange={(colorId) => {
                        const selectedColor = colors.find((color) => color.id === colorId);
                        if (selectedColor) setThemeColor(selectedColor);
                    }}
                    aria-label="Theme Color"
                    className="grid w-full grid-cols-2 gap-3"
                >
                    {colors.map((color) => {
                        return (
                            <FieldLabel key={color.id}
                                style={{ backgroundColor: color.value }}
                                className="flex w-full min-w-28 items-center gap-3 rounded-lg border p-4 transition-colors [&:has([data-slot=radio-group-item][data-checked])]:border-secondary-foreground">
                                <RadioGroupItem
                                    value={color.id}
                                    id={color.id}
                                    data-value={color.value}
                                    icon={Check}
                                    iconClassName="text-secondary-foreground"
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
