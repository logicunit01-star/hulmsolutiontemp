import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { REGIONAL_LOCATIONS } from "@/lib/countries/data";
import { contactInfo } from "@/lib/contact-info";

const featureLinks = [
  { title: "Product overview", href: "/apps/" },
  { title: "Mobile POS", href: "/mobile-pos/" },
  { title: "Inventory management", href: "/inventory-management/" },
  { title: "Purchase orders", href: "/purchase-orders/" },
  { title: "Vendor management", href: "/vendors-management/" },
  { title: "Order management", href: "/order-management/" },
  { title: "Customer management", href: "/customer-management/" },
  { title: "Reporting & insights", href: "/reporting-module/" },
];

const industryLinks = [
  { title: "Retail store POS", href: "/industries/retail-store/" },
  { title: "Restaurant POS", href: "/industries/restaurant-pos/" },
  { title: "Coffee shop & cafe POS", href: "/industries/cafe/" },
  { title: "Bakery POS", href: "/industries/bakery-pos-system/" },
  { title: "Pharmacy POS", href: "/industries/pharmacy-store/" },
  { title: "Salon & spa POS", href: "/industries/salon-pos/" },
  { title: "Clothing store POS", href: "/industries/clothing-store/" },
  { title: "Furniture store POS", href: "/industries/furniture-store/" },
];

const companyLinks = [
  { title: "About", href: "/about/" },
  { title: "Contact", href: "/contact/" },
  { title: "Sign in", href: "https://app.hulmsolutions.com/", external: true },
  { title: "Start free trial", href: "https://app.hulmsolutions.com/Register", external: true },
];

const legalLinks = [
  { title: "Privacy Policy", href: "/privacy-policy/" },
  { title: "Terms & Conditions", href: "/terms-and-conditions/" },
  { title: "Editorial Policy", href: "/editorial-policy/" },
  { title: "Cookie Policy", href: "/cookie-policy/" },
];

const socialLinks = [
  { title: "LinkedIn", href: "https://www.linkedin.com/company/hulm-solutions/" },
  { title: "Instagram", href: "https://www.instagram.com/hulmsolutions" },
  { title: "YouTube", href: "https://www.youtube.com/@Hulmsolutions" },
];

export function UsaFooter() {
  const year = 2026;

  return (
    <footer
      data-usa-dark
      className="border-t border-[#1C3D37] bg-[#0F2A26] text-slate-200"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-2">
            <a
              href="#top"
              aria-label="Hulm POS — back to top"
              className="inline-flex min-h-[44px] items-center rounded-lg"
            >
              <span className="relative block shrink-0 w-[157px] h-[50px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo/hulm-logo.svg"
                  alt="Hulm POS"
                  width={157}
                  height={50}
                  className="block h-full w-auto"
                />
                <span className="absolute left-[38px] top-[38px] whitespace-nowrap font-sans text-[10px] font-semibold leading-none tracking-[0.005em] text-[#7AE582]">
                  Making Every Sale Seamless
                </span>
              </span>
            </a>
            <p className="usa-small mt-4 max-w-sm text-slate-200">
              Cloud based POS software for US retail stores, restaurants, bars, coffee shops and salons.
            </p>
            <div className="mt-5 space-y-3 text-[15px] text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                <span>{contactInfo.address.display}</span>
              </div>
              <a
                href={`https://wa.me/${contactInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 text-slate-200 transition-colors hover:text-[#7AE582]"
              >
                <WhatsAppIcon size={16} className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp: {contactInfo.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="inline-flex min-h-[44px] items-center gap-2.5 text-slate-200 transition-colors hover:text-[#7AE582]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#7AE582]" aria-hidden="true" />
                <span>{contactInfo.email}</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#7AE582]">
              Features
            </h3>
            <ul className="space-y-1">
              {featureLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-[15px] text-slate-200 transition-colors hover:text-[#7AE582]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#7AE582]">
              Industries
            </h3>
            <ul className="space-y-1">
              {industryLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-[15px] text-slate-200 transition-colors hover:text-[#7AE582]"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#7AE582]">
              Company
            </h3>
            <ul className="space-y-1">
              {companyLinks.map((item) => (
                <li key={item.title}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-slate-200 transition-colors hover:text-[#7AE582]"
                    >
                      {item.title}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center text-[15px] text-slate-200 transition-colors hover:text-[#7AE582]"
                    >
                      {item.title}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-b border-white/15 py-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-slate-300">
              Regional editions
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {REGIONAL_LOCATIONS.map((location) => (
                <Link
                  key={location.code}
                  href={location.href}
                  aria-current={location.code === "US" ? "page" : undefined}
                  className={`inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors hover:text-[#7AE582] ${
                    location.code === "US" ? "text-[#7AE582] underline underline-offset-4" : "text-slate-200"
                  }`}
                >
                  <span className="mr-1.5" aria-hidden="true">
                    {location.flag}
                  </span>
                  {location.country}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-[14px] text-slate-300 md:flex-row md:items-center md:justify-between">
          <p className="usa-caption mb-0">
            &copy; {year} Hulm Solutions (Pvt) Ltd. Built by Logic-unit.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#7AE582]"
              >
                {item.title}
              </Link>
            ))}
            {socialLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#7AE582]"
              >
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
