"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureBorderGlow from '@/components/sections/feature/featureBorderGlow/FeatureBorderGlow';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Rocket, ShieldCheck, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="fluid"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Games",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Darkstar Games"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="Darkstar Games"
      description="Crafting next-generation immersive experiences for Mobile and PC platforms."
      buttons={[
        {
          text: "Explore Games",
          href: "#products",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pulsating-neon-lines-darkness-flow-light-art_169016-70235.jpg",
          imageAlt: "dark fantasy game art",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/galaxy-background-illustration_23-2151909862.jpg",
          imageAlt: "sci-fi game background",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cyberpunk-night-city_23-2151999277.jpg",
          imageAlt: "cyberpunk city night",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fantasy-characters-experiencing-love_23-2151164444.jpg",
          imageAlt: "fantasy dragon combat",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/view-rock-formations-with-nature-landscape_23-2151723146.jpg",
          imageAlt: "mystical glowing forest",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/purple-powder-mix-splash-with-dark-background_23-2149339829.jpg",
          imageAlt: "abstract cosmic explosion",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Our Studio"
      title="Welcome to Darkstar Games"
      description="We are a dedicated team of passionate developers based in the future of digital entertainment."
      subdescription="From intense mobile action to massive PC open-world adventures, we prioritize quality, performance, and player satisfaction."
      icon={Star}
      imageSrc="http://img.b2bpic.net/free-photo/black-laptop-screen-dark-room-night_169016-58233.jpg"
      mediaAnimation="blur-reveal"
      imageAlt="game developer studio"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBorderGlow
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Rocket,
          title: "Cutting-edge Tech",
          description: "Leveraging state-of-the-art engines for maximum immersion.",
        },
        {
          icon: Users,
          title: "Player-Centric",
          description: "Designing games with community feedback and player experience in mind.",
        },
        {
          icon: ShieldCheck,
          title: "Performance First",
          description: "Optimized to run flawlessly on both mobile and high-end hardware.",
        },
      ]}
      title="Why Choose Us?"
      description="Pushing the boundaries of what's possible in gaming."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Void Echoes",
          price: "PC / Mobile",
          imageSrc: "http://img.b2bpic.net/free-vector/purple-fantasy-deco-frame-ui-game-interface_107791-32349.jpg",
          imageAlt: "sci-fi game cover art",
        },
        {
          id: "2",
          name: "Neon Syndicate",
          price: "PC",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-time-machines-design_23-2151599311.jpg",
          imageAlt: "action game character",
        },
        {
          id: "3",
          name: "Station Zero",
          price: "Mobile",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-zombies-foggy-forest_1048-8851.jpg",
          imageAlt: "survival horror art",
        },
        {
          id: "4",
          name: "Empire of Ash",
          price: "PC",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-fantasy-scene_23-2151127926.jpg",
          imageAlt: "fantasy strategy map",
        },
        {
          id: "5",
          name: "Velocity Prime",
          price: "PC / Mobile",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-car-driving-city_23-2151674322.jpg",
          imageAlt: "cyberpunk racing game",
        },
        {
          id: "6",
          name: "Titan Soul",
          price: "PC",
          imageSrc: "http://img.b2bpic.net/free-photo/fantasy-group-adventurers_23-2151470678.jpg",
          imageAlt: "epic boss fight art",
        },
      ]}
      title="Our Games"
      description="Discover our portfolio of immersive titles across various platforms."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "1",
          value: "1.5M+",
          description: "Active Players",
        },
        {
          id: "2",
          value: "50+",
          description: "Countries Reached",
        },
        {
          id: "3",
          value: "12",
          description: "Titles Released",
        },
      ]}
      title="Our Reach"
      description="Making waves across the global gaming community."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Alex R.",
          handle: "@alexgamer",
          testimonial: "Darkstar Games creates unparalleled experiences. Station Zero is my absolute favorite!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/studio-photo-happy-excited-crazy-smiling-woman-playing-videogames-addicted-playstation-isolated-pink-color-background_273443-5168.jpg",
        },
        {
          id: "2",
          name: "Sarah K.",
          handle: "@sarahplays",
          testimonial: "The performance optimization is incredible on mobile. Highly recommended.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-playing-video-game-with-his-console_23-2149142780.jpg",
        },
        {
          id: "3",
          name: "Michael D.",
          handle: "@michaeldev",
          testimonial: "Empire of Ash provides such a deep strategy experience. Can't wait for more.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/young-sporty-man-wearing-sportswear-headband-with-headphones-surprised_141793-37324.jpg",
        },
        {
          id: "4",
          name: "Jane M.",
          handle: "@janem",
          testimonial: "Beautiful art style and immersive mechanics. Truly top tier development.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/gamer-wearing-headphones-talking-with-friends-online-multiplayer-shooter_482257-116216.jpg",
        },
        {
          id: "5",
          name: "Robert L.",
          handle: "@robplays",
          testimonial: "The cross-platform support works perfectly. Amazing work!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/ethnic-young-man-winking-while-standing-with-basketball_23-2148203706.jpg",
        },
      ]}
      showRating={true}
      title="Player Voices"
      description="What our community says about their experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Which platforms do you support?",
          content: "We support major mobile platforms (iOS/Android) and PC (Windows/Steam).",
        },
        {
          id: "2",
          title: "Do you offer community support?",
          content: "Yes! Join our Discord server to connect with developers and fellow players.",
        },
        {
          id: "3",
          title: "How can I join the beta program?",
          content: "Sign up for our newsletter to receive early access announcements.",
        },
      ]}
      sideTitle="Frequently Asked"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "canvas-reveal",
      }}
      text="Get in touch for collaborations, press inquiries, or support."
      buttons={[
        {
          text: "Contact Support",
          href: "mailto:support@darkstargames.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Darkstar Games"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
