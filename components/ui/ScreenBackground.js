import { LinearGradient } from "expo-linear-gradient";
import { Colors } from "../../constants/style";

export default function ScreenBackground({ children }) {
  return (
    <LinearGradient
      colors={[Colors.primary100, Colors.surface]}
      style={{ flex: 1 }}
    >
      {children}
    </LinearGradient>
  );
}
