import SectionPlaceholder from "../../components/SectionPlaceholder/SectionPlaceholder";
import "./FAQ.css";

/**
 * INTEL / FAQ section  →  appears at #faq, preview at /?section=faq
 * Owner: (add your name in README.md in this folder)
 *
 * Replace the placeholder below with your section. Keep every class name
 * prefixed with "faq-" so your CSS can't affect other sections.
 */
export default function FAQ() {
  return (
    <SectionPlaceholder
      number="08"
      title="Intel / FAQ"
      folder="FAQ"
      brief="Frequently asked questions. Use accessible expand/collapse (a <button> with aria-expanded, or <details>/<summary>)."
      ideas={["Eligibility, team size, cost", "What to bring / prerequisites", "Contact for other questions"]}
    />
  );
}
