/**
 * ============================================================================
 * HOMEPAGE - SIKKIM-SPECIFIC
 * ============================================================================
 * 
 * Purpose: Main landing page for the RTI platform, specifically configured
 *          for Sikkim state.
 * 
 * State Usage: Sikkim (active) - This is the primary homepage
 * 
 * Key Features:
 * - Hardcoded to use Sikkim state data
 * - Uses lazy-loaded Sikkim-specific components
 * - Implements conversion-first layout with trust signals
 * - Comprehensive SEO optimization with structured data
 * 
 * Component Structure (in order):
 * 1. Hero section (headline, value proposition, primary CTA)
 * 2. Trust signals (applications filed, experience, credibility)
 * 3. Booking/consultation form
 * 4. Why FileMyRTI (platform benefits)
 * 5. Final CTA section
 * 6. Service cards (interactive two-column layout)
 * 7. How RTI filing works (step-by-step process)
 * 8. Testimonials
 * 9. WhatsApp help section
 * 10. Departments covered (auto-sliding carousel)
 * 11. RTI Templates section
 * 12. FAQ section
 * 
 * Performance:
 * - All components are lazy-loaded with Suspense boundaries
 * - Uses useDeferredValue for non-critical state updates
 * - Static data fallback ensures immediate rendering
 * 
 * Used by: Sikkim (homepage route "/")
 * ============================================================================
 */

import React, { lazy, Suspense, useDeferredValue } from 'react';
import { Helmet } from 'react-helmet-async';
import { useStateData } from '../hooks/useStateData';
import { LazyChatbot } from '../components/common/LazyChatbot';

// ====== COMMON COMPONENTS (Lazy Loaded) ======
const Navbar = lazy(() => import('../components/common/Navbar').then(m => ({ default: m.Navbar })));
const Footer = lazy(() => import('../components/common/Footer').then(m => ({ default: m.Footer })));

// ====== SIKKIM-SPECIFIC COMPONENTS (Lazy Loaded) ======
// All Sikkim components are state-specific and used only on homepage
const SikkimHero = lazy(() => import('../components/sikkim/SikkimHero').then(m => ({ default: m.SikkimHero })));
const SikkimTrustStrip = lazy(() => import('../components/sikkim/SikkimTrustStrip').then(m => ({ default: m.SikkimTrustStrip })));
const SikkimDepartmentsCoveredSection = lazy(() => import('../components/sikkim/SikkimDepartmentsCoveredSection').then(m => ({ default: m.SikkimDepartmentsCoveredSection })));
const SikkimFinalCTASection = lazy(() => import('../components/sikkim/SikkimFinalCTASection').then(m => ({ default: m.SikkimFinalCTASection })));
const SikkimWhyFileRTISection = lazy(() => import('../components/sikkim/SikkimWhyFileRTISection').then(m => ({ default: m.SikkimWhyFileRTISection })));
const SikkimComprehensiveForm = lazy(() => import('../components/sikkim/SikkimComprehensiveForm').then(m => ({ default: m.SikkimComprehensiveForm })));
const SikkimEnhancedHowItWorks = lazy(() => import('../components/sikkim/SikkimEnhancedHowItWorks').then(m => ({ default: m.SikkimEnhancedHowItWorks })));
const SikkimEnhancedDepartments = lazy(() => import('../components/sikkim/SikkimEnhancedDepartments').then(m => ({ default: m.SikkimEnhancedDepartments })));
const SikkimEnhancedFAQ = lazy(() => import('../components/sikkim/SikkimEnhancedFAQ').then(m => ({ default: m.SikkimEnhancedFAQ })));
const SikkimEnhancedTestimonials = lazy(() => import('../components/sikkim/SikkimEnhancedTestimonials').then(m => ({ default: m.SikkimEnhancedTestimonials })));
const SikkimWhatsAppHelp = lazy(() => import('../components/sikkim/SikkimWhatsAppHelp').then(m => ({ default: m.SikkimWhatsAppHelp })));
const SikkimEnhancedServices = lazy(() => import('../components/sikkim/SikkimEnhancedServices').then(m => ({ default: m.SikkimEnhancedServices })));

export const Home: React.FC = () => {
  // ====== STATE DATA MANAGEMENT ======
  // Homepage is hardcoded to Sikkim state
  const { stateData, isLoading } = useStateData('sikkim');
  
  // Defer non-critical state updates to reduce Total Blocking Time (TBT)
  const deferredStateData = useDeferredValue(stateData);

  // Show minimal loading state only if no static data available
  if (isLoading && !stateData) {
    return (
      <>
        <div className="min-h-screen flex flex-col">
          <main className="flex-grow flex items-center justify-center bg-gray-50">
            <div className="text-center px-4">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
              <p className="mt-4 text-gray-600">Loading...</p>
            </div>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
          <LazyChatbot />
        </div>
      </>
    );
  }

  // Fallback if stateData is null (shouldn't happen with static data)
  // Use stateData for the check, deferredStateData might be null initially
  if (!stateData) {
    return (
      <>
        <div className="min-h-screen flex flex-col">
          <main className="flex-grow flex items-center justify-center bg-gray-50">
            <div className="text-center px-4">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Unable to load state data</h1>
              <p className="text-gray-600">Please try again later.</p>
            </div>
          </main>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
          <LazyChatbot />
        </div>
      </>
    );
  }

  // ====== DATA PREPARATION ======
  // Use stateData for rendering (deferredStateData might be null initially)
  const dataToUse = deferredStateData || stateData;

  // ====== SEO METADATA ======
  const pageTitle = `File RTI Online in Sikkim - FileMyRTI`;
  const pageDescription = `File RTI online in Sikkim with FileMyRTI. Get expert-drafted RTI applications and appeals for Sikkim Government departments, Secretariat and district offices from home.`;
  const canonicalUrl = typeof window !== 'undefined' ? window.location.href : `https://filemyrti.com/`;
  const ogImage = `https://filemyrti.com/src/assets/icons/logo.webp`;

  // ====== STRUCTURED DATA (JSON-LD) ======
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "FileMyRTI",
    "url": "https://filemyrti.com",
    "logo": "https://filemyrti.com/src/assets/icons/logo.webp",
    "description": pageDescription,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    },
    "sameAs": [],
    "areaServed": {
      "@type": "State",
      "name": dataToUse.name
    },
    "serviceType": "RTI Filing Service",
    "offers": {
      "@type": "Offer",
      "description": "RTI Filing Services",
      "areaServed": dataToUse.name
    }
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://filemyrti.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": `RTI in ${dataToUse.name}`,
        "item": canonicalUrl
      }
    ]
  };

  // FAQ Structured Data
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can I file RTI online for Sikkim Government departments?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can file RTI applications for all Sikkim Government departments online through FileMyRTI. We handle drafting, submission, fee payment, and tracking for departments like Secretariat, Home, Finance, Revenue, Police, Education, Health, Public Works, and all other Sikkim state departments without requiring you to visit any office."
        }
      },
      {
        "@type": "Question",
        "name": "What is the RTI application fee in Sikkim?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The RTI application fee in Sikkim is ₹10 for state government departments. Citizens holding BPL (Below Poverty Line) cards are exempted from paying the fee. We handle the fee payment process for you when filing your RTI application."
        }
      },
      {
        "@type": "Question",
        "name": "How long does Sikkim State Information Commission take to respond?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "As per the RTI Act 2005, the Public Information Officer (PIO) of Sikkim Government departments must provide information within 30 days from the date of receipt. For matters concerning life and liberty, the response must be provided within 48 hours. If no response is received, you can file a first appeal to the Sikkim State Information Commission."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to visit Sikkim Secretariat or district offices to file RTI?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, you don't need to visit any Sikkim government office including the Secretariat in Gangtok or district offices. The RTI filing process can be completed fully online with assistance from FileMyRTI. We handle all paperwork, submission to the correct department, fee payment, and tracking for you."
        }
      },
      {
        "@type": "Question",
        "name": "Which Sikkim Government departments accept RTI applications?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can file RTI applications for all Sikkim Government departments including Secretariat, Home Department, Finance, Planning & Development, Revenue, Land Revenue & Disaster Management, Police, Fire Services, Prisons, Education, Health & Family Welfare, Public Works, Urban Development, Rural Development, Agriculture, Commerce & Industries, Tourism & Civil Aviation, Forest & Environment, Information Technology, Transport, Power, Water Resources, Social Welfare, and all other state departments."
        }
      },
      {
        "@type": "Question",
        "name": "Can I file RTI for Sikkim district collectorates and sub-divisional offices?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can file RTI applications for district-level offices in all four districts of Sikkim - Gangtok District, Pakyong District, Mangan District, and Gyalshing District. This includes district collectorates, sub-divisional offices, and other district-level departments."
        }
      },
      {
        "@type": "Question",
        "name": "What information can I request from Sikkim Government through RTI?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can request any information held by Sikkim Government departments including government decisions, policies, public expenditure, service delivery status, project details, official records, documents, land records, scheme benefits, and any other information that is not exempted under the RTI Act 2005."
        }
      },
      {
        "@type": "Question",
        "name": "Can I file RTI anonymously for Sikkim departments?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer anonymous RTI filing services for Sikkim Government departments where your identity is protected throughout the process. Our team files the application on behalf of our organization, ensuring your privacy while exercising your right to information. This is particularly useful for sensitive queries."
        }
      },
      {
        "@type": "Question",
        "name": "What if Sikkim State Information Commission doesn't respond or I'm unsatisfied?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If you don't receive a response within 30 days from Sikkim Government departments or are unsatisfied with the reply, you can file a first appeal to the Sikkim State Information Commission within 30 days. If still unsatisfied, you can file a second appeal. FileMyRTI assists with drafting and filing appeals to ensure proper follow-up."
        }
      },
      {
        "@type": "Question",
        "name": "How do I file RTI for Sikkim Municipal Corporation or local bodies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, you can file RTI applications for Sikkim municipal bodies including Gangtok Municipal Corporation and other local bodies. These are public authorities under the RTI Act and must provide information. FileMyRTI can help you file RTI applications to these local bodies as well."
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={`RTI, ${dataToUse.name}, Right to Information, File RTI Online, ${dataToUse.name} RTI, RTI Act 2005, ${dataToUse.name} government information, RTI filing ${dataToUse.name}, RTI application ${dataToUse.name}`} />
        <meta name="author" content="FileMyRTI" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="FileMyRTI" />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={canonicalUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbStructuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqStructuredData)}
        </script>
      </Helmet>
      <Suspense fallback={<div className="h-12 bg-white sticky top-0 z-[100]" />}>
        <Navbar />
      </Suspense>
      <div className="min-h-screen flex flex-col">
        <main id="main-content" className="flex-grow" role="main" aria-label="Main content" style={{ paddingTop: 0 }}>
          {/* 1. Hero section (headline, value proposition, primary CTA) */}
          <Suspense fallback={
            <div className="bg-primary-600 pt-12 pb-12" data-loading>
              <div className="container-responsive max-w-7xl mx-auto px-4">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  File RTI Online for Sikkim Government Departments
                </h1>
              </div>
            </div>
          }>
            <SikkimHero stateName={dataToUse.name} />
          </Suspense>

          {/* 2. Trust signals (applications filed, experience, credibility) */}
          <Suspense fallback={<div className="min-h-[120px] bg-primary-600" />}>
            <SikkimTrustStrip />
          </Suspense>

          {/* 3. Booking / consultation form */}
          <Suspense fallback={<div className="min-h-[600px]" />}>
            <SikkimComprehensiveForm />
          </Suspense>

          {/* 4. Why FileMyRTI (platform benefits, not RTI law explanation) */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <SikkimWhyFileRTISection />
          </Suspense>

          {/* 5. "Ready to Exercise Your RTI?" CTA section (button only) */}
          <Suspense fallback={<div className="min-h-[200px]" />}>
            <SikkimFinalCTASection />
          </Suspense>

          {/* Service Cards Section */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <SikkimEnhancedServices />
          </Suspense>

          {/* 6. How RTI filing works (step-by-step process) */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <SikkimEnhancedHowItWorks />
          </Suspense>

          {/* 7. Testimonials */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <SikkimEnhancedTestimonials />
          </Suspense>

          {/* 8. WhatsApp help section (informational support) */}
          <Suspense fallback={<div className="min-h-[200px]" />}>
            <SikkimWhatsAppHelp />
          </Suspense>

          {/* 13. List of Sikkim government departments supported */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <SikkimDepartmentsCoveredSection />
          </Suspense>

          {/* 9. RTI Templates for Sikkim (letter templates/resources) */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <SikkimEnhancedDepartments />
          </Suspense>

          {/* 10. FAQ section */}
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <SikkimEnhancedFAQ />
          </Suspense>


        </main>
        <footer role="contentinfo">
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </footer>
        <LazyChatbot />
      </div>
    </>
  );
};

