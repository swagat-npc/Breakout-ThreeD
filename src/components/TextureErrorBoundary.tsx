import { Component, type ReactNode } from "react";

interface Props {
  fallback: ReactNode;
  children: ReactNode;
}

interface State {
  failed: boolean;
}

// Catches errors thrown while rendering its children (here: useTexture failing
// to load an image) and renders `fallback` instead, so one broken texture
// doesn't take down the whole page.
// Error boundaries have to be class components: React has no hook for this.
class TextureErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    // Keep the real error visible in the console for debugging.
    console.error("Texture failed to load, using fallback:", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default TextureErrorBoundary;
