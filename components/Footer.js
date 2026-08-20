import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-14 text-white/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="Nobotech Solution Ltd" width={32} height={32} className="rounded-lg" />
              <span className="font-display text-base font-semibold text-white">
                Nobotech Solution Ltd
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              IT and software solutions for businesses that need their
              systems to work together.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
            <div>
              <h4 className="font-semibold text-white">Company</h4>
              <ul className="mt-3 space-y-2">
                <li><a href="#services" className="hover:text-white">Services</a></li>
                <li><a href="#approach" className="hover:text-white">Approach</a></li>
                <li><a href="#careers" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white">Resources</h4>
              <ul className="mt-3 space-y-2">
                <li><a href="#blog" className="hover:text-white">Blog</a></li>
                <li><a href="#contact" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white">Legal</h4>
              <ul className="mt-3 space-y-2">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Nobotech Solution Ltd. All rights reserved.</span>
          <span>Company Reg No. — add on incorporation</span>
        </div>
      </div>
    </footer>
  );
}
