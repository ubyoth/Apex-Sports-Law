
import React, { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const SITE_URL = "https://apexsportslaw.com";

const SLUG =
  "field-of-play-doctrine-cas-senegal-morocco-part-i";

const PAGE_URL = `${SITE_URL}/knowledge/${SLUG}`;

const PDF_URL =
  "https://res.cloudinary.com/dq7vjblwd/image/upload/v1797977349/FIELD_OF_PLAY_DOCTRINE_E-BOOK_BY_APEX_ADVOCATES_c2r01r.pdf";

// Cloudinary first-page PDF preview.
// This transformation renders page 1 as a JPEG.
const COVER_IMAGE =
  "https://res.cloudinary.com/dq7vjblwd/image/upload/pg_1,f_jpg,w_1200,q_auto/v1797977349/FIELD_OF_PLAY_DOCTRINE_E-BOOK_BY_APEX_ADVOCATES_c2r01r.pdf";

// Attachment delivery URL for downloading.
const DOWNLOAD_URL =
  "https://res.cloudinary.com/dq7vjblwd/image/upload/fl_attachment/v1797977349/FIELD_OF_PLAY_DOCTRINE_E-BOOK_BY_APEX_ADVOCATES_c2r01r.pdf";

const TITLE =
  "“Field Of Play” Doctrine: The Decision of The Court Of Arbitration For Sport (CAS) in Senegalese Football Federation (FSF) and The Royal Moroccan Football Federation (FRMF) – Part I";

const DESCRIPTION =
  "A legal examination of the dispute between the Senegalese Football Federation and the Royal Moroccan Football Federation following the 2025 Africa Cup of Nations final, examining the match officials' reports and the decisions of the CAF Disciplinary and Appeal Boards.";

const PUBLISHER = "Apex Sports Law";

const EBOOK: React.FC = () => {
  const documentJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "DigitalDocument",
      name: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
      image: COVER_IMAGE,
      encodingFormat: "application/pdf",
      isAccessibleForFree: true,
      inLanguage: "en",
      publisher: {
        "@type": "Organization",
        name: PUBLISHER,
        url: SITE_URL,
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": PAGE_URL,
      },
      encoding: {
        "@type": "MediaObject",
        contentUrl: PDF_URL,
        encodingFormat: "application/pdf",
      },
    }),
    []
  );

  const breadcrumbJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Knowledge Centre",
          item: `${SITE_URL}/knowledge`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: TITLE,
          item: PAGE_URL,
        },
      ],
    }),
    []
  );

  return (
    <>
      <Helmet>
        <title>
          Field of Play Doctrine – Part I | Apex Sports Law
        </title>

        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta name="robots" content="index,follow" />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={PUBLISHER} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={COVER_IMAGE} />
        <meta property="og:image:secure_url" content={COVER_IMAGE} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={COVER_IMAGE} />

        <script type="application/ld+json">
          {JSON.stringify(breadcrumbJsonLd)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(documentJsonLd)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-white dark:bg-black py-16 sm:py-20">
        <main className="max-w-5xl mx-auto px-6">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-slate-500">
              <li>
                <Link to="/" className="hover:text-accent-gold transition-colors">
                  Home
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li>
                <Link
                  to="/knowledge"
                  className="hover:text-accent-gold transition-colors"
                >
                  Knowledge Centre
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li className="text-slate-700 dark:text-slate-300 line-clamp-1">
                Field of Play Doctrine – Part I
              </li>
            </ol>
          </nav>

          <Link
            to="/knowledge"
            className="text-accent-gold text-sm font-bold mb-8 inline-block"
          >
            ← Back to Knowledge Centre
          </Link>

          {/* Ebook Hero */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            {/* Ebook Cover */}
            <div className="flex justify-center">
              <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-accent-gold/20 bg-slate-100 dark:bg-neutral-900">
                <img
                  src={COVER_IMAGE}
                  alt="Field of Play Doctrine – Part I eBook cover"
                  className="w-full h-auto object-contain"
                  loading="eager"
                />
              </div>
            </div>

            {/* Ebook Information */}
            <div>
              <span className="inline-flex items-center gap-2 text-accent-gold text-xs font-black uppercase tracking-[0.2em] mb-5">
                <span className="w-2 h-2 rounded-full bg-accent-gold" />
                Apex Sports Law Publication
              </span>

              <h1 className="text-3xl sm:text-4xl font-black leading-tight text-black dark:text-white mb-6">
                {TITLE}
              </h1>

              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-8">
                Part I · Downloadable Legal Publication
              </p>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                An examination of one of the most consequential football
                disputes arising from the 2025 Africa Cup of Nations final,
                exploring the regulatory and disciplinary proceedings
                involving the Senegalese Football Federation and the Royal
                Moroccan Football Federation.
              </p>

              <div className="flex flex-col gap-4">

                <a
                  href={DOWNLOAD_URL}
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-accent-gold text-black font-black uppercase tracking-widest text-xs hover:bg-yellow-600 transition-all shadow-lg"
                >
                  <span className="material-icons text-lg">download</span>
                  Download eBook (PDF)
                </a>

                <a
                  href={PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl border border-slate-300 dark:border-accent-gold/30 text-black dark:text-white font-bold text-xs uppercase tracking-widest hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
                >
                  <span className="material-icons text-lg">menu_book</span>
                  Read Online
                </a>

              </div>

              <p className="text-xs text-slate-500 mt-5">
                Free access · PDF format
              </p>
            </div>
          </section>

          {/* About the Publication */}
          <section className="mt-20 pt-12 border-t border-slate-200 dark:border-accent-gold/10">

            <h2 className="text-2xl font-bold text-black dark:text-white mb-6">
              About This Publication
            </h2>

            <div className="space-y-5 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">

              <p>
                The 2025 Africa Cup of Nations (AFCON) final between Senegal
                and Morocco will go down as one of the most dramatic finals
                in the history of the competition. Not only because of the
                dramatic scenes that punctuated the 90 minutes and extra
                time, but also because of the legal firestorm it ignited
                between the Senegalese Football Federation (FSF) and the
                Royal Moroccan Football Federation (FRMF), long after the
                centre referee, Jean-Jacques Ngambo Ndala, blew the final
                whistle at the Prince Moulay Abdellah Stadium in Rabat,
                Morocco.
              </p>

              <p>
                This publication examines the facts and regulatory
                proceedings that gave rise to the dispute, providing
                insight into the decisions reached by the relevant
                football disciplinary authorities.
              </p>

            </div>
          </section>

          {/* What the Ebook Covers */}
          <section className="mt-14">

            <h2 className="text-2xl font-bold text-black dark:text-white mb-8">
              What This Publication Covers
            </h2>

            <div className="space-y-5">

              {[
                "The facts that gave rise to the dispute between Senegal and Morocco.",
                "The official report from the match officials.",
                "Findings of the CAF Disciplinary Board.",
                "Findings of the CAF Appeal Board.",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 rounded-xl border border-slate-200 dark:border-accent-gold/10"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-gold/10 text-accent-gold flex items-center justify-center font-black text-sm">
                    {index + 1}
                  </span>

                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}

            </div>

            <div className="mt-8 p-6 rounded-xl bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-accent-gold/10">
              <h3 className="font-bold text-black dark:text-white mb-2">
                Coming in Part II
              </h3>

              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                The proceedings and decision of the Court of Arbitration
                for Sport (CAS), including the implications of its
                determination on the dispute.
              </p>
            </div>

          </section>

          {/* Download CTA */}
          <section className="mt-16 p-8 sm:p-10 rounded-2xl bg-black text-white text-center border border-accent-gold/20">

            <span className="material-icons text-accent-gold text-4xl mb-4">
              picture_as_pdf
            </span>

            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Read the Full Publication
            </h2>

            <p className="text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
              Access the complete Part I publication and explore the
              legal issues arising from this landmark football dispute.
            </p>

            <a
              href={DOWNLOAD_URL}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-accent-gold text-black font-black uppercase tracking-widest text-xs hover:bg-yellow-600 transition-all"
            >
              <span className="material-icons">download</span>
              Download Free eBook
            </a>

          </section>

          {/* Legal Support CTA */}
          <section className="mt-12 p-8 rounded-2xl border border-accent-gold/20 bg-black text-white">

            <h2 className="text-xl font-bold text-accent-gold mb-3">
              Need Legal Support on Football Regulations or Disputes?
            </h2>

            <p className="text-slate-300 mb-6 leading-relaxed">
              Explore our Sports Law practice or send a confidential
              inquiry for a tailored review of your matter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">

              <Link
                to="/practices/sports"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-accent-gold text-black font-black uppercase tracking-widest text-xs hover:bg-yellow-600 transition-all"
              >
                Sports Law Practice
              </Link>

              <Link
                to="/contact#direct-inquiry"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/20 text-white font-black uppercase tracking-widest text-xs hover:bg-white/5 transition-all"
              >
                Contact the Firm
              </Link>

            </div>
          </section>

        </main>
      </div>
    </>
  );
};

export default EBOOK;
