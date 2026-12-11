import { useState } from "react";
import ClasificadoDossierStage from "./components/ClasificadoDossierStage";
import HideoutFaqScene from "./components/HideoutFaqScene";
import RegisterModal from "./components/RegisterModal";
import TimeGreaterThanMoney from "./components/TimeGreaterThanMoney";
import "./FAQ.css";

/**
 * INTEL / FAQ section  →  appears at #faq, preview at /?section=faq
 * Owner: Swara (PR #7)
 *
 * The hideout scene, the case-file FAQ and the "time > money" band.
 * The site's own Navbar/Footer are used, so this section's Navbar.jsx and
 * Footer.jsx (from the standalone version) are kept but not rendered.
 * Questions and answers live in data/faqData.js.
 */
export default function FAQ() {
  const [caseFileOpen, setCaseFileOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [registerOpen, setRegisterOpen] = useState(false);

  const scrollToFile = () => {
    const el = document.getElementById("clasificado-file");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="faq-root">
      <HideoutFaqScene onOpenRegister={() => setRegisterOpen(true)} onScrollToCaseFiles={scrollToFile} />

      <ClasificadoDossierStage
        caseFileOpen={caseFileOpen}
        onSetCaseFileOpen={setCaseFileOpen}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenRegister={() => setRegisterOpen(true)}
      />

      <TimeGreaterThanMoney
        onOpenBookFromFooter={() => {
          setCaseFileOpen(true);
          setTimeout(scrollToFile, 60);
        }}
      />

      <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </div>
  );
}
