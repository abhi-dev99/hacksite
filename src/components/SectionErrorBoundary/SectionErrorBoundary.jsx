import { Component } from "react";

/**
 * If a section throws an error while rendering, show a small notice in
 * its place instead of crashing the whole website.
 * (React only supports this with a class component.)
 */
export default class SectionErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error) {
    console.error(`[section: ${this.props.name}] failed to render`, error);
  }

  render() {
    if (!this.state.error) return this.props.children;

    // Visitors see a quiet gap; developers see what broke.
    if (!import.meta.env.DEV) return null;
    return (
      <div
        role="alert"
        style={{
          margin: "2rem var(--gutter)",
          padding: "1.25rem",
          border: "1px dashed var(--c-red-accent)",
          fontFamily: "var(--f-mono)",
          fontSize: "0.85rem",
          color: "var(--c-red-accent)",
        }}
      >
        Section “{this.props.name}” crashed: {String(this.state.error.message)}
        <br />
        See the browser console (F12) for details.
      </div>
    );
  }
}
