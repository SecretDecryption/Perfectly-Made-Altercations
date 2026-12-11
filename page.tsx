import VagaroWidget from "./VagaroWidget";
import ServiceCards from "./ServiceCards";

const bookingUrl = "https://mysite.vagaro.com/mkstudio5/book-now";
const membershipDetailsUrl = "https://mysite.vagaro.com/mkstudio5/memberships";
const membershipCheckoutUrl =
  "https://www.vagaro.com/cl/FXOWv4OWI4u6akim~~pzsBeI2z~esSGAUy2VtYjDla4=";
const grandOpeningRsvpUrl =
  process.env.NODE_ENV === "development"
    ? "/rsvp-preview"
    : process.env.MK_STUDIO_RSVP_URL?.trim() || null;

const grandOpeningFlyer = (
  <img
    src="/mk-studio/grand-opening.png"
    alt="MK Studio grand opening invitation for Sunday, November 29, 2026 from 1:00 PM to 4:00 PM at 18 Ainslie Street South, Cambridge, Ontario"
    width="1774"
    height="887"
    loading="lazy"
  />
);

const faqs = [
  {
    question: "How do I know which treatment is right for me?",
    answer:
      "Start with a consultation. Masoda will listen to your goals, review the treatment area and recommend an approach that feels realistic and comfortable for you.",
  },
  {
    question: "How many laser hair removal sessions will I need?",
    answer:
      "Every treatment plan is different. The area being treated, your hair and skin, and your response between appointments all shape the recommended schedule.",
  },
  {
    question: "Where is MK Studio located?",
    answer:
      "MK Studio is located at 18 Ainslie Street South in downtown Cambridge, Ontario.",
  },
  {
    question: "Is financing available?",
    answer:
      "Financing options are available through iFinance. You can review eligibility and terms before committing to a treatment plan.",
  },
];

const iplPricing = [
  {
    name: "Full Face",
    tagline: "Brighten · even tone · reduce redness",
    image: "/mk-studio/ipl-treatment-full-face.png",
    imageAlt: "Close-up portrait showing clear, luminous facial skin",
    imageWidth: 744,
    imageHeight: 868,
    single: "$249",
    singleLabel: "Single session",
    regularPackage: "$675",
  },
  {
    name: "Face + Neck",
    tagline: "Brighter skin · reduce age spots · improve redness",
    image: "/mk-studio/ipl-treatment-face-neck.png",
    imageAlt: "Close-up portrait highlighting the face and neck treatment area",
    imageWidth: 765,
    imageHeight: 899,
    single: "$349",
    singleLabel: "Single session",
    regularPackage: "$899",
  },
  {
    name: "Face + Neck + Chest",
    tagline: "Complete rejuvenation for a youthful, even complexion",
    image: "/mk-studio/ipl-treatment-face-neck-chest.png",
    imageAlt: "Portrait highlighting the neck and chest treatment area",
    imageWidth: 838,
    imageHeight: 762,
    single: "$449",
    singleLabel: "Single session",
    regularPackage: "$1,149",
  },
  {
    name: "Chest",
    tagline: "Reduce sun damage and pigmentation",
    image: "/mk-studio/ipl-treatment-chest.jpeg",
    imageAlt: "Chest treatment area with clear, even-looking skin",
    imageWidth: 304,
    imageHeight: 114,
    single: "$225",
    singleLabel: "Single session",
    regularPackage: "$575",
  },
  {
    name: "Hands",
    tagline: "Improve sun spots and even skin tone",
    image: "/mk-studio/ipl-treatment-hands.jpeg",
    imageAlt: "Hands with smooth, even-looking skin",
    imageWidth: 304,
    imageHeight: 104,
    single: "$150",
    singleLabel: "Single session",
    regularPackage: "$399",
  },
  {
    name: "Spot Treatment",
    tagline: "Target small areas: sun spots, vessels and pigmentation",
    image: "/mk-studio/ipl-treatment-spot.jpeg",
    imageAlt: "Close-up example of a small pigmentation spot treatment area",
    imageWidth: 80,
    imageHeight: 80,
    single: "$75",
    singleLabel: "Regular price",
    regularPackage: null,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="MK Studio home">
          <img
            className="brand-logo"
            src="/mk-studio/logo.png"
            alt=""
            width="56"
            height="56"
          />
          <span className="brand-copy">
            <span className="brand-name">MK Studio</span>
            <small>Cambridge</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#membership">Membership</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="header-book"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
          data-vagaro-booking
        >
          Book now
        </a>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-inner">
            <p className="eyebrow hero-eyebrow">
              <span aria-hidden="true" /> Medical aesthetics · Cambridge
            </p>

            <h1 id="hero-title">
              Your glow,
              <em> entirely your own.</em>
            </h1>

            <p className="hero-copy">
              Laser hair removal, medical-grade facials, permanent makeup,
              brows and lashes—personalized by Masoda in Cambridge.
            </p>

            <div className="hero-actions">
              <a
                className="button button-dark"
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                data-vagaro-booking
              >
                Book an appointment <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#services">
                Explore services <span aria-hidden="true">↓</span>
              </a>
            </div>

            <ul className="trust-list" aria-label="Studio credentials">
              <li>Certified Medical Aesthetician</li>
              <li>8+ years of experience</li>
              <li>Cambridge, Ontario</li>
            </ul>
          </div>

          <figure className="hero-portrait">
            <img
              src="/mk-studio/masoda-scrubs-hd.png"
              alt="Masoda, founder and medical aesthetician at MK Studio"
              width="213"
              height="320"
              loading="eager"
            />
            <figcaption>
              <span>Masoda Khaliqi</span>
              Founder · Medical aesthetician
            </figcaption>
          </figure>

          <p className="hero-word" aria-hidden="true">
            Radiant
          </p>
          <div className="hero-mark" aria-hidden="true">
            <span>MK</span>
          </div>
        </section>

        <section
          className="grand-opening"
          id="grand-opening"
          aria-labelledby="grand-opening-title"
        >
          <div className="grand-opening-heading">
            <div>
              <p className="eyebrow">You&apos;re invited</p>
              <h2 id="grand-opening-title">Celebrate our grand opening.</h2>
            </div>
            <p>
              Join us Sunday, November 29, 2026, from 1:00 PM to 4:00 PM at
              18 Ainslie Street South, Cambridge. Meet the team, enjoy
              refreshments and explore our services, with exclusive
              promotions and giveaways throughout the afternoon.
            </p>
          </div>

          {grandOpeningRsvpUrl ? (
            <a
              className="grand-opening-flyer"
              href={grandOpeningRsvpUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="View the MK Studio grand opening invitation and RSVP"
            >
              {grandOpeningFlyer}
            </a>
          ) : (
            <div className="grand-opening-flyer">{grandOpeningFlyer}</div>
          )}

          <div className="grand-opening-action">
            {grandOpeningRsvpUrl ? (
              <>
                <p>
                  Planning to join us? Add your name and party size to MK Studio&apos;s
                  private guest list.
                </p>
                <a
                  className="button grand-opening-button"
                  href={grandOpeningRsvpUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  RSVP for the grand opening <span aria-hidden="true">↗</span>
                </a>
              </>
            ) : (
              <p>Online RSVPs are not open yet. Check back soon.</p>
            )}
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="service-intro">
            <p className="eyebrow">Treatments</p>
            <h2 id="services-title">Made for you.</h2>
          </div>

          <ServiceCards />
        </section>

        <section className="ipl-feature" id="ipl" aria-labelledby="ipl-title">
          <div className="ipl-copy">
            <div className="ipl-copy-content">
              <p className="eyebrow">Now at MK Studio · InMode Lumecca</p>
              <h2 id="ipl-title">
                Lumecca IPL.
                <em> Brighter, clearer, more even-looking skin.</em>
              </h2>
              <p>
                Our IPL treatment uses InMode Lumecca technology to target
                pigmentation, sun damage, age spots, redness, visible vessels and
                uneven skin tone. It helps improve overall skin clarity and
                complexion, leaving the skin looking brighter, clearer and more
                even.
              </p>
              <ul className="ipl-benefits">
                <li>Targets sun damage, brown spots and pigmentation</li>
                <li>Helps reduce redness and visible vessels</li>
                <li>Minimal downtime with a personalized treatment plan</li>
              </ul>
              <a
                className="button button-dark"
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                data-vagaro-booking
              >
                View IPL options and book <span aria-hidden="true">↗</span>
              </a>
            </div>

            <figure className="ipl-visual">
              <img
                src="/mk-studio/ipl-lumecca-clean.png"
                alt="Introducing Lumecca IPL at MK Studio with treatment benefits and minimal downtime"
                width="840"
                height="1871"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="ipl-pricing" aria-labelledby="ipl-pricing-title">
            <div className="ipl-pricing-heading">
              <div>
                <p className="eyebrow">Treatment menu</p>
                <h3 id="ipl-pricing-title">IPL treatment pricing.</h3>
              </div>
              <p>
                Review regular single-session and package pricing below. For
                best results, a series of three treatments spaced four to six
                weeks apart is recommended.
              </p>
            </div>

            <div className="ipl-price-grid" aria-label="IPL treatment pricing">
              {iplPricing.map((treatment) => (
                <article className="ipl-price-card" key={treatment.name}>
                  <div
                    className={`ipl-treatment-image${
                      treatment.name === "Spot Treatment"
                        ? " ipl-treatment-image-detail"
                        : ""
                    }`}
                  >
                    <img
                      src={treatment.image}
                      alt={treatment.imageAlt}
                      width={treatment.imageWidth}
                      height={treatment.imageHeight}
                      loading="lazy"
                    />
                  </div>

                  <div className="ipl-treatment-copy">
                    <h4>{treatment.name}</h4>
                    <p>{treatment.tagline}</p>

                    <div
                      className={`ipl-rate-grid${
                        treatment.regularPackage ? "" : " ipl-rate-grid-single"
                      }`}
                    >
                      <div className="ipl-rate">
                        <strong>{treatment.single}</strong>
                        <span>{treatment.singleLabel}</span>
                        {treatment.regularPackage && <small>Regular price</small>}
                      </div>
                      {treatment.regularPackage && (
                        <div className="ipl-rate">
                          <strong>{treatment.regularPackage}</strong>
                          <span>Package of 3</span>
                          <small>Regular price</small>
                        </div>
                      )}
                    </div>

                    <a
                      className="ipl-book-treatment"
                      href={bookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-vagaro-booking
                      aria-label={`Book ${treatment.name} IPL treatment`}
                    >
                      Book this treatment <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-main">
            <p className="eyebrow">The woman behind MK</p>
            <h2 id="about-title">Meet Masoda.</h2>
            <p className="about-lead">
              A certified medical aesthetician and permanent makeup artist
              known for honest guidance, gentle care and results tailored to
              the person—not the trend.
            </p>
            <p>
              With more than eight years in beauty and aesthetics, Masoda brings
              technical expertise and an easy, personal energy to every
              appointment. Her goal is simple: help you feel confident in skin
              that still feels like yours.
            </p>
            <a
              className="text-link"
              href="https://www.instagram.com/mkstudioaesthetics/"
              target="_blank"
              rel="noreferrer"
            >
              Follow the studio <span aria-hidden="true">↗</span>
            </a>
          </div>

          <aside className="about-note" aria-label="MK Studio approach">
            <p className="eyebrow">The MK approach</p>
            <p className="statement">
              Honest advice. Considered technique. Beauty that never feels
              overdone.
            </p>
            <ul>
              <li>One-on-one care</li>
              <li>Personalized treatment plans</li>
              <li>Comfort-first appointments</li>
            </ul>
          </aside>
        </section>

        <section className="joy-profile" id="joy" aria-labelledby="joy-title">
          <div className="joy-profile-inner">
            <div className="joy-profile-heading">
              <p className="eyebrow">The MK Studio team</p>
              <h2 id="joy-title">Meet Joy.</h2>
              <p className="joy-profile-role">Registered Practical Nurse (RPN)</p>
            </div>

            <figure className="joy-profile-portrait">
              <img
                src="/mk-studio/joy-barker.webp"
                alt="Joy, registered practical nurse at MK Studio"
                width="1200"
                height="1806"
                loading="lazy"
              />
            </figure>

            <div className="joy-profile-bio">
              <p>
                Joy is a Registered Practical Nurse with 12 years of nursing
                experience. She worked in wound care at Guelph General Hospital,
                spent more than a decade providing bedside care in long-term care,
                and has supported patients and families through community and
                palliative care in the Guelph area for over five years.
              </p>
              <p>
                Joy brings that same compassion and attention to detail to
                aesthetics. She believes treatments should enhance the features
                that make each person unique and help them feel confident in their
                own skin.
              </p>
              <p className="joy-profile-personal">
                Outside of work, Joy enjoys travelling and the arts. She&apos;s a
                proud mother of two daughters and has been happily married for
                26 years.
              </p>
            </div>
          </div>
        </section>

        <section
          className="studio-gallery"
          aria-labelledby="studio-gallery-title"
        >
          <div className="gallery-heading">
            <p className="eyebrow">Inside MK Studio</p>
            <h2 id="studio-gallery-title">Expert care, in every detail.</h2>
          </div>
          <div className="gallery-grid">
            <figure className="gallery-item gallery-item-wide">
              <img
                src="/mk-studio/laser-treatment-hd.png"
                alt="Masoda performing a laser treatment at MK Studio"
                width="320"
                height="213"
                loading="lazy"
              />
              <figcaption>Advanced treatment technology</figcaption>
            </figure>
            <figure className="gallery-item">
              <img
                src="/mk-studio/facial-treatment-hd.png"
                alt="A personalized facial treatment at MK Studio"
                width="240"
                height="320"
                loading="lazy"
              />
              <figcaption>Comfort-first appointments</figcaption>
            </figure>
            <figure className="gallery-item">
              <img
                src="/mk-studio/brushes-hd.png"
                alt="Masoda holding professional treatment brushes"
                width="214"
                height="321"
                loading="lazy"
              />
              <figcaption>A detail-focused approach</figcaption>
            </figure>
            <figure className="gallery-item gallery-item-portrait">
              <img
                src="/mk-studio/masoda-portrait-hd.png"
                alt="Masoda seated in her Cambridge studio"
                width="213"
                height="320"
                loading="lazy"
              />
              <figcaption>The woman behind MK</figcaption>
            </figure>
          </div>
        </section>

        <section
          className="membership"
          id="membership"
          aria-labelledby="membership-title"
        >
          <div className="membership-orbit" aria-hidden="true">
            MK
          </div>
          <div>
            <p className="eyebrow">Consistent care · Member pricing</p>
            <h2 id="membership-title">The MK Glow Membership.</h2>
          </div>
          <div className="membership-copy">
            <p>
              Turn skincare into a ritual with preferred pricing and regular
              time reserved for your glow goals. Review the membership details
              first—no account is needed until you decide to join.
            </p>
            <div className="membership-actions">
              <a
                className="button button-light"
                href={membershipDetailsUrl}
                target="_blank"
                rel="noreferrer"
              >
                View membership details <span aria-hidden="true">↗</span>
              </a>
              <a
                className="membership-join-link"
                href={membershipCheckoutUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ready to join? Continue to Vagaro <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="video-feature" aria-labelledby="video-title">
          <div className="video-copy">
            <p className="eyebrow">Studio tips</p>
            <h2 id="video-title">A little expert guidance.</h2>
            <p>
              Watch Masoda share simple, practical advice for getting more from
              your skincare and treatment routine.
            </p>
          </div>
          <div className="video-frame">
            <video
              controls
              muted
              playsInline
              preload="metadata"
              poster="/mk-studio/brushes-hd.png"
              aria-label="MK Studio skincare tip video"
            >
              <source src="/mk-studio/tip-tuesday.mp4" type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>
        </section>

        <section className="process" aria-labelledby="process-title">
          <div className="process-heading">
            <p className="eyebrow">What to expect</p>
            <h2 id="process-title">A calm path to your best result.</h2>
          </div>
          <ol className="process-list">
            <li>
              <span>01</span>
              <div>
                <h3>Talk it through</h3>
                <p>Share your goals and get clear, pressure-free guidance.</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>Make it personal</h3>
                <p>Receive a treatment plan tailored to you and your comfort.</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>Keep the glow</h3>
                <p>Follow a simple care rhythm designed for lasting confidence.</p>
              </div>
            </li>
          </ol>
        </section>

        <section className="reviews" id="reviews" aria-labelledby="reviews-title">
          <p className="eyebrow">Kind words, verified</p>
          <h2 id="reviews-title">
            Come for the expertise.
            <em> Stay for the care.</em>
          </h2>
          <p>
            See what clients say about their experience with Masoda and MK
            Studio.
          </p>
          <a
            className="button button-dark"
            href="https://g.co/kgs/vgtw1g8"
            target="_blank"
            rel="noreferrer"
          >
            Read Google reviews <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="faq" aria-labelledby="faq-title">
          <div className="faq-heading">
            <p className="eyebrow">Good to know</p>
            <h2 id="faq-title">Before you book.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-title-wrap">
            <p className="eyebrow">Visit the studio</p>
            <h2 id="contact-title">Ready when you are.</h2>
          </div>

          <div className="contact-details">
            <div>
              <p className="detail-label">Location</p>
              <address>
                18 Ainslie Street South
                <br />
                Cambridge, Ontario
              </address>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=18+Ainslie+Street+South+Cambridge+Ontario"
                target="_blank"
                rel="noreferrer"
              >
                Get directions <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div>
              <p className="detail-label">Call</p>
              <a className="contact-phone" href="tel:+12266004258">
                226 600 4258
              </a>
              <a
                className="text-link"
                href="https://apply.medicard.com/24359"
                target="_blank"
                rel="noreferrer"
              >
                Explore financing <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <a
            className="contact-book"
            href={bookingUrl}
            target="_blank"
            rel="noreferrer"
            data-vagaro-booking
          >
            Book your appointment <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top" aria-label="MK Studio home">
          <img
            className="brand-logo"
            src="/mk-studio/logo.png"
            alt=""
            width="56"
            height="56"
            loading="lazy"
          />
          <span className="brand-copy">
            <span className="brand-name">MK Studio</span>
            <small>Cambridge</small>
          </span>
        </a>
        <p>Certified medical aesthetics, made personal.</p>
        <div className="social-links" aria-label="Social links">
          <a
            href="https://www.instagram.com/mkstudioaesthetics/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/share/1BcvK4HjLX/?mibextid=LQQJ4d"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
          <a
            href="https://www.tiktok.com/@mk_studio04"
            target="_blank"
            rel="noreferrer"
          >
            TikTok
          </a>
        </div>
      </footer>
      <VagaroWidget />
    </>
  );
}
