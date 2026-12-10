import SectionPlaceholder from "../../components/SectionPlaceholder/SectionPlaceholder";
import "./Prizes.css";

/**
 * THE LOOT section  →  appears at #prizes, preview at /?section=prizes
 * Owner: (add your name in README.md in this folder)
 *
 * Replace the placeholder below with your section. Keep every class name
 * prefixed with "prizes-" so your CSS can't affect other sections.
 */
export default function Prizes() {
  return (
    <SectionPlaceholder
      number="05"
      title="The Loot"
      folder="Prizes"
      brief="Prizes and rewards. Do not publish amounts until officially confirmed."
      ideas={["Winner / runner-up / special categories", "Perks for all participants", "Certificates"]}
    />
  );
}
