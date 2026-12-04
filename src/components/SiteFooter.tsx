import { Logo } from "./Logo";
import { wrap } from "@/lib/styles";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, SITE_URL } from "@/lib/campaign";

export function SiteFooter() {
  return (
    <footer id="contacto" className="scroll-mt-header bg-ink py-7 pt-[52px] text-[#efe6d8]">
      <div className={wrap}>
        <div className="mb-9 grid gap-8 min-[701px]:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Logo
              className="footer-logo"
              showSubtitle={false}
              style={{ fontSize: "1.6rem" }}
            />
            <p className="mt-3.5 mb-2 text-[0.92rem] text-[#cfc3b2]">
              Asociación Civil Casa Libertad
              <br />
              La Plata, Buenos Aires, Argentina
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-sans text-[0.82rem] tracking-[1.5px] text-miel uppercase">
              Contacto
            </h4>
            <p className="mb-2 text-[0.92rem] text-[#cfc3b2]">
              <a
                href="mailto:casalibertadlaplata@gmail.com"
                className="break-words text-[#efe6d8]/85 no-underline hover:text-miel hover:opacity-100"
              >
                casalibertadlaplata@gmail.com
              </a>
            </p>
            <p className="mb-2 text-[0.92rem] text-[#cfc3b2]">
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="break-words text-[#efe6d8]/85 no-underline hover:text-miel hover:opacity-100"
              >
                casaliber.com.ar
              </a>
            </p>
            <p className="mb-2 text-[0.92rem] text-[#cfc3b2]">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de Casa Liber"
                className="inline-flex items-center gap-2 text-[#efe6d8]/85 no-underline hover:text-miel hover:opacity-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 shrink-0"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-sans text-[0.82rem] tracking-[1.5px] text-miel uppercase">
              Explorar
            </h4>
            <p className="mb-2 text-[0.92rem] text-[#cfc3b2]">
              <a
                href="/#quienes"
                className="text-[#efe6d8]/85 no-underline hover:text-miel hover:opacity-100"
              >
                Quiénes somos
              </a>
            </p>
            <p className="mb-2 text-[0.92rem] text-[#cfc3b2]">
              <a
                href="/#programas"
                className="text-[#efe6d8]/85 no-underline hover:text-miel hover:opacity-100"
              >
                Cómo trabajamos
              </a>
            </p>
            {/* Oculto temporalmente (A1)
            <p className="mb-2 text-[0.92rem] text-[#cfc3b2]">
              <a
                href="/#niveles"
                className="text-[#efe6d8]/85 no-underline hover:text-miel hover:opacity-100"
              >
                Sumá tu empresa
              </a>
            </p>
            */}
          </div>
        </div>
        <div className="border-t border-white/10 pt-[18px] text-center text-[0.78rem] text-[#a89b8a]">
          © {new Date().getFullYear()} Casa Libertad — Asociación Civil. Todos
          los vínculos importan.
        </div>
      </div>
    </footer>
  );
}
