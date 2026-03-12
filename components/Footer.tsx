import Link from "next/link";

const socialLinks = [
  { href: "https://www.facebook.com/bsharpcorp", label: "Facebook", d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
  { href: "https://www.instagram.com/bsharpcorp/", label: "Instagram", d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
  { href: "https://in.linkedin.com/company/bsharpcorp", label: "LinkedIn", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { href: "https://x.com/bsharpcorp", label: "X", d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { href: "https://www.youtube.com/@bsharpcorp", label: "YouTube", d: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="w-12 h-12 bg-[#6c5ce7]/10 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#6c5ce7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
              </svg>
            </div>
            <p className="text-gray-600 text-sm mb-5">
              Bsharp Converse - AI Powered Frontline Learning.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-[#6c5ce7] hover:text-[#6c5ce7] transition-colors text-gray-500"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={s.d} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-[#101011] mb-5">Company</h4>
            <div className="space-y-3.5 text-sm">
              {[
                { label: "About Us", href: "https://bsharpcorp.com/about-us" },
                { label: "Career", href: "https://bsharpcorp.com/careers" },
              ].map((l) => (
                <div key={l.label}>
                  <Link href={l.href} className="text-gray-600 hover:text-[#6c5ce7] transition-colors">
                    {l.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-[#101011] mb-5">Resources</h4>
            <div className="space-y-3.5 text-sm">
              {[
                { label: "Blogs", href: "https://bsharpcorp.com/blog" },
                { label: "Contact Us", href: "https://bsharpcorp.com/contact-sales" },
                { label: "Privacy Policy", href: "https://bsharpcorp.com/converse/privacy/" },
                { label: "Terms & Conditions", href: "https://bsharpcorp.com/converse/termsandconditions/" },
              ].map((l) => (
                <div key={l.label}>
                  <Link href={l.href} className="text-gray-600 hover:text-[#6c5ce7] transition-colors">
                    {l.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Download App */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-[#101011] mb-5">Download App</h4>
            <Link href="https://bsharp.work/get-the-app/download" className="block">
              <div className="w-36 h-36 bg-[#101011] rounded-xl p-3 mb-3">
                <div className="w-full h-full bg-white rounded-lg flex items-center justify-center">
                  <svg className="w-20 h-20 text-[#101011]" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="5" y="5" width="25" height="25" />
                    <rect x="70" y="5" width="25" height="25" />
                    <rect x="5" y="70" width="25" height="25" />
                    <rect x="35" y="5" width="8" height="8" />
                    <rect x="50" y="5" width="8" height="8" />
                    <rect x="35" y="20" width="8" height="8" />
                    <rect x="57" y="20" width="8" height="8" />
                    <rect x="5" y="35" width="8" height="8" />
                    <rect x="20" y="35" width="8" height="8" />
                    <rect x="35" y="35" width="8" height="8" />
                    <rect x="50" y="35" width="8" height="8" />
                    <rect x="65" y="35" width="8" height="8" />
                    <rect x="87" y="35" width="8" height="8" />
                    <rect x="5" y="50" width="8" height="8" />
                    <rect x="35" y="50" width="8" height="8" />
                    <rect x="57" y="50" width="8" height="8" />
                    <rect x="72" y="50" width="8" height="8" />
                    <rect x="87" y="50" width="8" height="8" />
                    <rect x="35" y="65" width="8" height="8" />
                    <rect x="50" y="65" width="8" height="8" />
                    <rect x="72" y="65" width="8" height="8" />
                    <rect x="35" y="80" width="8" height="8" />
                    <rect x="57" y="80" width="8" height="8" />
                    <rect x="72" y="80" width="8" height="8" />
                    <rect x="87" y="80" width="8" height="8" />
                    <rect x="50" y="87" width="8" height="8" />
                    <rect x="87" y="65" width="8" height="8" />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-gray-500">IOS / Android</p>
            </Link>
          </div>
        </div>
      </div>

      {/* Large watermark */}
      <div className="overflow-hidden py-10">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-[#6c5ce7]/10 italic select-none whitespace-nowrap">
            Bsharp Converse
          </h2>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100 py-5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs text-gray-500">
            We are a multi-product SAAS company with a focus on &apos;Enabling
            frontline teams&apos;. We believe that better employee experience
            will lead to better customer experience.
          </p>
        </div>
      </div>
    </footer>
  );
}
