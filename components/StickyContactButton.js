"use client";
 
/**
 * StickyContactButton.js
 *
 * A floating "Contact Us" button pinned to the viewport (position: fixed),
 * so it stays visible at all times regardless of scroll position.
 *
 * By default it smooth-scrolls to your Contact section. This assumes
 * components/Contact.js renders a section with id="contact" — if it
 * doesn't yet, add id="contact" to that section's outer element, e.g.:
 *   <section id="contact"> ... </section>
 *
 * Drop this component once in app/page.js, OUTSIDE the <main> flow is fine
 * too — position: fixed means its place in the JSX tree doesn't matter for
 * where it renders on screen. Simplest is right at the bottom of the
 * fragment, after <Footer />.
 */
 
export default function StickyContactButton() {
  // TEMPORARY: wired directly to WhatsApp for testing.
  // Swap this back to the #contact scroll behavior once you're done testing —
  // see the commented-out version below.
  const whatsappNumber = "8801956130798"; // country code + number, no leading 0 or +
  const whatsappMessage = "Hi! I'd like to know more about Nobotech Solution.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;
 
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-3 font-display text-sm font-medium text-white shadow-lg shadow-brand-purple/30 transition-transform duration-200 hover:scale-105 active:scale-95 md:bottom-8 md:right-8"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      Contact Us
    </a>
  );
}
 
/*
 * Original #contact scroll-to version, for switching back later:
 *
 * export default function StickyContactButton() {
 *   const handleClick = (e) => {
 *     const target = document.getElementById("contact");
 *     if (target) {
 *       e.preventDefault();
 *       target.scrollIntoView({ behavior: "smooth" });
 *     }
 *   };
 *
 *   return (
 *     <a href="#contact" onClick={handleClick} className="...">
 *       Contact Us
 *     </a>
 *   );
 * }
 */
 