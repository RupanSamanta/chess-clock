import { useEffect, useState } from "react";
import colors from "@/components/app-settings/colors";
import { ThemeContext } from "@/contexts/theme-context";

export function ThemeProvider({ children }) {
  const [themeColor, setThemeColor] = useState(colors[0]);

  useEffect(() => {
    const body = document.body;
    body.style.setProperty("--primary", themeColor.value);
    body.style.setProperty("--color-primary", themeColor.value);
  }, [themeColor]);

  return (
    <ThemeContext.Provider value={{ themeColor, setThemeColor }}>
      {children}
    </ThemeContext.Provider>
  );
}
