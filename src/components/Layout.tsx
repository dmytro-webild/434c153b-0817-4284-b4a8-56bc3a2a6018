import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="hairline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="DigiMade Creative"
          button={{
            text: "Start Project",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="hairline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="DIGIMADE CREATIVE"
          media="image"
          fit
          columns={[
            {
              title: "Production",
              links: [
                {
                  text: "Selected Works",
                  href: "#profile"
                },
                {
                  text: "Visual Worlds",
                  href: "#parts"
                },
                {
                  text: "Production Journey",
                  href: "#process"
                }
              ]
            },
            {
              title: "Studio",
              links: [
                {
                  text: "Commercial Rates",
                  href: "#pricing"
                },
                {
                  text: "Client Testimonials",
                  href: "#testimonials"
                },
                {
                  text: "Submit Inquiry",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "hello@creative.digimade.tech",
                  href: "mailto:hello@creative.digimade.tech"
                },
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 DigiMade Creative",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
