import { Stack } from "expo-router";
import { AvoidingViewProvider } from "../components/AvoidingView";
import { StatusBarManager } from "../components/StatusBarManager";
import { ThemeProvider } from "../contexts/ThemeContext";
import '../global.css';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AvoidingViewProvider>
        <StatusBarManager />
        <Stack screenOptions={{ headerShown: false }} />
      </AvoidingViewProvider>
    </ThemeProvider>
  );
}
