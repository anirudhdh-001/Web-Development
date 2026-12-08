import { Children, createContext, useState } from "react";

export let ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("Light")

    return (
        <ThemeContext value={theme}>
            {children}
        </ThemeContext>
    )
}