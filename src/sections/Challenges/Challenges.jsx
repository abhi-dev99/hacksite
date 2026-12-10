import SectionPlaceholder from "../../components/SectionPlaceholder/SectionPlaceholder";
import "./Challenges.css";

/**
 * THE CHALLENGES section  →  appears at #challenges, preview at /?section=challenges
 * Owner: (add your name in README.md in this folder)
 *
 * Replace the placeholder below with your section. Keep every class name
 * prefixed with "challenges-" so your CSS can't affect other sections.
 */
export default function Challenges() {
  return (
    <SectionPlaceholder
      number="03"
      title="The Challenges"
      folder="Challenges"
      brief="The challenge tracks / problem themes. Content not finalised: keep placeholders until the organising team confirms."
      ideas={["One card per track or challenge type", "Difficulty / skills involved", "Rules of engagement (high level)"]}
    />
  );
}
