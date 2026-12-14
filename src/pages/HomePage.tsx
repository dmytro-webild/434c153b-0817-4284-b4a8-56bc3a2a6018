import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import ProcessExplodedParts from "@/components/sections/features/ProcessExplodedParts";
import GallerySinglePart from "@/components/sections/gallery/GallerySinglePart";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/rev-camera/model.2ff7b8bc68ec.glb"
        scale={1.9}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="AI REEL"
          modelPose={{}}
          colorLabel="Preset"
          items={[
            {
              name: "Cinematic Gold"
            }
          ]}
          modelLabel="Camera"
          model="8K-RAW"
          introDelay={2.6}
          media="model"
          productImageAlt="Professional cinematic camera lens illuminated in dark production studio stage"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="WORLDS"
          title="CREATE"
          items={[
            {
              title: "Luxury Vehicles",
              type: "Environment",
              value: "Ultra 4K"
            },
            {
              title: "Private Jets",
              type: "Environment",
              value: "Altitude"
            },
            {
              title: "Fashion Styling",
              type: "Style World",
              value: "Pure Style"
            },
            {
              title: "Gourmet Dining",
              type: "Culinary",
              value: "Cinematic"
            },
            {
              title: "Future Tech",
              type: "3D Aesthetic",
              value: "8K Render"
            },
            {
              title: "Human Stories",
              type: "Narrative",
              value: "Authentic"
            },
            {
              title: "Action Motion",
              type: "Commercial",
              value: "Dynamic"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/man-with-tablet-looking-away_23-2147689357.jpg"
          productImageAlt="Man with tablet looking away"
        />
      </div>

      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="03 options"
          title="Studio Tiers"
          description="Select a tailored commercial production package to elevate your brand with cinematic visual storytelling."
          items={[
            {
              name: "Essential",
              price: "Custom",
              features: [
                "15s & 30s Commercials",
                "AI Storyboard Drafts",
                "4K Master Renders"
              ],
              button: {
                text: "Get Started",
                href: "#contact"
              }
            },
            {
              name: "Cinematic",
              price: "Custom",
              features: [
                "60s Hero Commercial",
                "Multi-World Scenes",
                "Cinematic Audio Mix",
                "24h Delivery Option"
              ],
              button: {
                text: "Select Tier",
                href: "#contact"
              }
            },
            {
              name: "Director",
              price: "Custom",
              features: [
                "Complete Ad Suite",
                "16:9 And 9:16 Cuts",
                "Commander Annie AI",
                "Bespoke 3D Assets"
              ],
              button: {
                text: "Contact Studio",
                href: "#contact"
              }
            }
          ]}
          model={{
            rx: -27,
            ry: 360,
            radius: 7,
            scale: 0.85,
            sm: {
              radius: 9
            }
          }}
          media="model"
        />
      </div>

      <div id="process" data-webild-section="ProcessExplodedParts" data-webild-section-id="ProcessExplodedParts-1" data-section="process" data-scene>
        <ProcessExplodedParts
          items={[
            {
              name: "Input URL",
              part: "input"
            },
            {
              name: "AI Scripting",
              part: "script"
            },
            {
              name: "Visual Style",
              part: "style"
            },
            {
              name: "Color Grade",
              part: "color"
            },
            {
              name: "Sound Design",
              part: "sound"
            },
            {
              name: "Final Render",
              part: "render"
            }
          ]}
          model={[
            {
              at: 0.1,
              ry: 279,
              radius: 9
            },
            {
              ry: 279,
              radius: 6,
              explode: 1,
              sm: {
                radius: 10,
                spread: 0.6
              },
              at: 0.45
            },
            {
              ry: 285,
              radius: 6,
              explode: 1,
              sm: {
                radius: 10,
                spread: 0.6
              },
              at: 0.6
            }
          ]}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/portrait-female-movie-producer_23-2148915843.jpg"
          productImageAlt="Portrait female movie producer"
        />
      </div>

      <div id="profile" data-webild-section="GallerySinglePart" data-webild-section-id="GallerySinglePart-1" data-section="profile">
        <GallerySinglePart
          counter="01 / 06"
          title="Selected Works"
          description="High-end cinematic commercial production showcasing dimensional storytelling and AI-powered visual craftsmanship."
          model={{
            ry: 360,
            rz: -90,
            rx: -108,
            radius: 4,
            scale: 2.1,
            y: -0.45,
            sm: {
              radius: 6,
              scale: 1.3,
              y: -0.3
            }
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/couple-stands-bugatti-lamborgini-somewhere-monte-carlo_1304-3910.jpg"
          productImageAlt="Couple stands between Bugatti and Lamborgini somewhere in Monte Carlo"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "DigiMade delivered a high-end cinematic commercial in under 24 hours. Phenomenal work!",
              name: "Priya Morales",
              role: "CEO, TechInnovate"
            },
            {
              quote: "The atmospheric lighting and visual depth transformed our luxury brand campaign completely.",
              name: "James Turner",
              role: "Director, FashionLux"
            },
            {
              quote: "Our campaign ROI increased by 4.2x within two weeks of launching our commercial.",
              name: "Katie Hughes",
              role: "Founder, VaneCo"
            },
            {
              quote: "Immersive video and dramatic visuals made our brand commercial truly unforgettable.",
              name: "Luke Carter",
              role: "Brand Manager"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Start Production"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Studio",
              value: "San Francisco, CA"
            },
            {
              label: "Email",
              value: "hello@digimade.tech",
              href: "mailto:hello@digimade.tech"
            },
            {
              label: "Direct Line",
              value: "+1 (415) 890-2411",
              href: "tel:+14158902411"
            },
            {
              label: "Turnaround",
              value: "24h cinematic concept delivery"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Business Email"
          messageLabel="Project Vision & Details"
          submitText="Inquire Now"
          successText="Thank you. Our creative team will review your request within 24 hours."
          sendingText="Preparing brief..."
          errorText="Submission failed. Please try again."
        />
      </div>
    </>
  );
}
