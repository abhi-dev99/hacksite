import SectionPlaceholder from "../../components/SectionPlaceholder/SectionPlaceholder";
import "./Timeline.css";

/**
 * TIMELINE section  →  appears at #timeline, preview at /?section=timeline
 * Owner: (add your name in README.md in this folder)
 *
 * Replace the placeholder below with your section. Keep every class name
 * prefixed with "timeline-" so your CSS can't affect other sections.
 */
export default function Timeline() {
  return (
    <SectionPlaceholder
      number="04"
      title="Timeline"
      folder="Timeline"
      brief="The event schedule, phase by phase. Dates are not finalised: use 'TBA' placeholders."
      ideas={["Each phase: name, short description, date/time (TBA)", "Keep event data in a separate data file in this folder", "Optional countdown to the start date (only once a date is confirmed)"]}
    />
  );
}
