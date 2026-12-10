import SectionPlaceholder from "../../components/SectionPlaceholder/SectionPlaceholder";
import "./Team.css";

/**
 * THE CREW section  →  appears at #team, preview at /?section=team
 * Owner: (add your name in README.md in this folder)
 *
 * Replace the placeholder below with your section. Keep every class name
 * prefixed with "team-" so your CSS can't affect other sections.
 */
export default function Team() {
  return (
    <SectionPlaceholder
      number="07"
      title="The Crew"
      folder="Team"
      brief="The organising team from both communities."
      ideas={["Photo, name, role for each member", "Grouped by community or by role", "Social links (optional)"]}
    />
  );
}
