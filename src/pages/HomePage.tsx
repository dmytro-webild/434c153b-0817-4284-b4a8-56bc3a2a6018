import { useState } from "react";
import ModelStage from "@/components/kit/ModelStage";
import CitrusCanSet from "@/components/models/CitrusCanSet";
import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import ProcessExplodedParts from "@/components/sections/features/ProcessExplodedParts";
import SocialContentSection from "@/components/sections/social/SocialContentSection";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  const [loaderComplete, setLoaderComplete] = useState(false);

  return (
    <>
      <ScrollToneBackdrop />

      <ModelStage model={<CitrusCanSet />} />

      <LoaderRingProgress exitAt={0} onComplete={() => setLoaderComplete(true)} />

      {/* Shot 1: Wide shot of full photographic set */}
      <div
        id="hero"
        data-webild-section="HeroWordmarkDial"
        data-webild-section-id="HeroWordmarkDial-1"
        data-section="hero"
        data-model='[{"x":0,"y":-0.08,"z":0,"rx":8,"ry":-15,"radius":4.5,"scale":1,"opacity":1}]'
      >
        <HeroWordmarkDial
          title="DIGIMADE CREATIVE"
          subtitle="Citrus Can Commercial Set"
          posterSrc="https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797304063291-r2h4jshw.webp"
          productImageAlt="Citrus Can on Cobalt Plinth Photographic Commercial Set"
          loaderComplete={loaderComplete}
        />
      </div>

      {/* Shot 2: Push in to macro condensation detail */}
      <div
        id="parts"
        data-webild-section="ProductPartsLedger"
        data-webild-section-id="ProductPartsLedger-1"
        data-section="parts"
      >
        <ProductPartsLedger
          label="MACRO"
          title="CONDENSATION"
          items={[
            {
              title: "Sub-millimeter Water Drops",
              type: "Surface Detail",
              value: "Ultra 8K",
            },
            {
              title: "Cobalt Plinth Reflection",
              type: "Set Environment",
              value: "Photoreal",
            },
            {
              title: "Warm Background Beam",
              type: "Studio Lighting",
              value: "Golden Ray",
            },
            {
              title: "Foreground Lemon Wedge",
              type: "Depth Layer",
              value: "Translucent",
            },
            {
              title: "Aluminum Body Clearcoat",
              type: "Material Finish",
              value: "High Specular",
            },
          ]}
          model={{
            x: -0.1,
            y: 0.35,
            z: 0,
            rx: 4,
            ry: 25,
            radius: 2.1,
            scale: 1.4,
            opacity: 1,
          }}
          media="model"
        />
      </div>

      {/* Shot 3: Circle stationary can (360° orbit) - keep copy off product during orbit */}
      <div
        id="process"
        data-webild-section="ProcessExplodedParts"
        data-webild-section-id="ProcessExplodedParts-1"
        data-section="process"
        data-scene
      >
        <ProcessExplodedParts
          items={[
            {
              name: "01 / Wide Set Opening",
              part: "wide",
            },
            {
              name: "02 / Push to Condensation",
              part: "macro",
            },
            {
              name: "03 / 360° Stationary Orbit",
              part: "orbit",
            },
            {
              name: "04 / Full Set Pull Back",
              part: "reveal",
            },
            {
              name: "05 / Commercial Campaign",
              part: "campaign",
            },
          ]}
          model={[
            {
              at: 0.0,
              x: 0,
              y: 0.1,
              z: 0,
              rx: 12,
              ry: 45,
              radius: 3.2,
              scale: 1.15,
            },
            {
              at: 0.5,
              x: 0,
              y: 0.1,
              z: 0,
              rx: 12,
              ry: 225,
              radius: 3.2,
              scale: 1.15,
            },
            {
              at: 1.0,
              x: 0,
              y: 0.1,
              z: 0,
              rx: 12,
              ry: 405,
              radius: 3.2,
              scale: 1.15,
            },
          ]}
          media="model"
        />
      </div>

      {/* Shot 4: Pull back to reveal the full photographic set */}
      <div
        id="pricing"
        data-webild-section="PricingAxisColumns"
        data-webild-section-id="PricingAxisColumns-1"
        data-section="pricing"
      >
        <PricingAxisColumns
          counter="03 options"
          title="Production Tiers"
          description="Select a tailored commercial production package to elevate your product with original scroll-directed 3D sets."
          items={[
            {
              name: "Essential",
              price: "Custom",
              features: [
                "15s & 30s Product Spot",
                "3D Set & Lighting Design",
                "4K Master Renders",
              ],
              button: {
                text: "Get Started",
                href: "#contact",
              },
            },
            {
              name: "Cinematic",
              price: "Custom",
              features: [
                "60s Continuous Orbit Spot",
                "Macro Condensation Pass",
                "Bespoke Sound Mix",
                "24h Concept Delivery",
              ],
              button: {
                text: "Select Tier",
                href: "#contact",
              },
            },
            {
              name: "Director",
              price: "Custom",
              features: [
                "Full Commercial Campaign",
                "16:9 & 9:16 Social Cuts",
                "Original 3D Set Assets",
              ],
              button: {
                text: "Contact Studio",
                href: "#contact",
              },
            },
          ]}
          model={{
            x: 0,
            y: -0.1,
            z: 0,
            rx: 14,
            ry: 360,
            radius: 5.2,
            scale: 0.95,
            opacity: 1,
          }}
          media="model"
        />
      </div>

      {/* Final reveal leads into campaign Reel and feed post */}
      <div
        id="social"
        data-webild-section="SocialContentSection"
        data-webild-section-id="SocialContentSection-1"
        data-section="social"
        data-model='[{"opacity":0}]'
      >
        <div id="profile">
          <SocialContentSection
            counter="01 / 01"
            label="CAMPAIGN REEL & FEED POST"
            title="Midnight Ignition"
            subtitle="Concept Campaign"
            description="Full social media commercial asset package, combining a high-impact vertical Reel with a refined feed post concept."
            reelSrc="https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797308227399-52h8g656.mp4"
            feedImageSrc="https://storage.googleapis.com/webild/users/user_3N1Z5N1rbH71PlI8fFvzA8ZRHAT/uploaded-1797308227396-7qocpexu.jpg"
            feedImageAlt="Midnight Ignition - Concept Campaign Feed Post showing Bugatti hypercar with Make An Entrance headline"
            ctaText="Make this for my brand"
            ctaHref="#contact"
          />
        </div>
      </div>

      {/* Leads into Get My Commercial Ideas inquiry form */}
      <div
        id="contact"
        data-webild-section="ContactAnchorDetails"
        data-webild-section-id="ContactAnchorDetails-1"
        data-section="contact"
        data-model='[{"opacity":0}]'
      >
        <ContactAnchorDetails
          title="Get My Commercial Ideas"
          media="image"
          details={[
            {
              label: "Inquiry Inbox",
              value: "hello@creative.digimade.tech",
              href: "mailto:hello@creative.digimade.tech",
            },
            {
              label: "Turnaround",
              value: "24h cinematic concept delivery",
            },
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
