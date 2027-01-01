import React from "react";
import {
  AboutSection,
  ArticlesSection,
  InterestsSection,
  Page,
  ProjectsSection,
} from "gatsby-theme-portfolio-minimal";
import { HeroSection } from "../gatsby-theme-portfolio-minimal/sections/Hero";
import { ContactSection } from "../gatsby-theme-portfolio-minimal/sections/Contact";
import SeoWrapper from "../components/SeoWrapper";
import { TestimonialsSection } from "../components/TestimonialsSection";
import testimonialsData from "../../content/sections/testimonials/testimonials.json";
import settings from "../../content/settings.json";

import "./index.css"

export default function IndexPage() {
  return (
    <>
      <SeoWrapper
        title="Mazen Emam — Software Engineer"
        description={settings.siteMetadata.description}
        useTitleTemplate={false}
      />
      {/* Splash replaces page HTML with the animation — crawlers see an empty body. */}
      <Page useSplashScreenAnimation={false}>
        <HeroSection sectionId="hero" />
        <ArticlesSection sectionId='articles' heading='Latest Articles' sources={["Blog"]} />
        <AboutSection sectionId='about' heading='About Me' />
        <TestimonialsSection sectionId="testimonials" heading="Recommendations" testimonials={testimonialsData} />
        <InterestsSection sectionId='skills' heading='Skills' />
        <ProjectsSection sectionId='projects' heading='My Side Projects' />
        <ContactSection sectionId="contact" heading="Contact" />
      </Page>
    </>
  );
}
