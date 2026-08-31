"use client";

import { Component, type ReactNode } from "react";

interface SceneErrorBoundaryProps {
  children: ReactNode;
  // rendered in place of the scene if it throws (e.g. WebGL context
  // creation failing on an old browser or a GPU-disabled machine).
  // defaults to null so the section's own background/layout still stands.
  fallback?: ReactNode;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

// react-three-fiber's <Canvas> can throw during mount when WebGL is
// unavailable or context creation fails. without a boundary here that
// exception propagates past the section and blanks the whole page, since
// none of the four canvas mount points (hero, ribbon, contact blob, fluid
// particles) are otherwise isolated from the rest of the tree.
export class SceneErrorBoundary extends Component<
  SceneErrorBoundaryProps,
  SceneErrorBoundaryState
> {
  state: SceneErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("[SceneErrorBoundary] scene failed to render:", error);
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}
