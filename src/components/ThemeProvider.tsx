import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"   // ✅ Start in dark mode
      enableSystem={false}  // ✅ Ignore system preference
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}
