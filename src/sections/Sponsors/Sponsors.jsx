import SectionPlaceholder from "../../components/SectionPlaceholder/SectionPlaceholder";
import "./Sponsors.css";

/**
 * PARTNERS section  →  appears at #sponsors, preview at /?section=sponsors
 * Owner: (add your name in README.md in this folder)
 *
 * Replace the placeholder below with your section. Keep every class name
 * prefixed with "sponsors-" so your CSS can't affect other sections.
 */
export default function Sponsors() {
  return (
    <SectionPlaceholder
      number="06"
      title="Partners"
      folder="Sponsors"
      brief="Sponsor and partner logos. Logos go in this folder's assets/ and are imported in the component."
      ideas={["Logo grid grouped by tier", "\"Become a sponsor\" contact link", "Community partners"]}
    />
  );
}
