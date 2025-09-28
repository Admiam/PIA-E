import { ThemeProvider } from "@/components/theme-provider"
import { ModeToggle } from "@/components/node-toggle"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

function App() {
    return (
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <ModeToggle />
            <div>Welcome to the App! Click Dashboard above to navigate.</div>
            <Button asChild>
                <Link to="/dashboard">Login</Link>
            </Button>
        </ThemeProvider>
    )
}

export default App