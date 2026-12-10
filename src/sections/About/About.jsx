import SectionPlaceholder from "../../components/SectionPlaceholder/SectionPlaceholder";
import "./About.css";

/**
 * ABOUT THE OPERATION section  →  appears at #about, preview at /?section=about
 * Owner: (add your name in README.md in this folder)
 *
 * Replace the placeholder below with your section. Keep every class name
 * prefixed with "about-" so your CSS can't affect other sections.
 */
export default function About() {
  return (
    <SectionPlaceholder
      number="02"
      title="About the Operation"
      folder="About"
      brief="What the hackathon is, who it's for and why it exists: reverse engineering + AI agents fixing intentionally broken repositories."
      ideas={["Short mission statement", "What participants will build (AI agents that find and fix broken repos)", "Who can participate / team size (once decided)", "The two organising communities"]}
    />
  );
}
