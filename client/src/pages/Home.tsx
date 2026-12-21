import { useState, type MouseEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Menu,
  X,
  Search,
  Layers3,
  ChartNoAxesCombined,
  KeyRound,
  MoveUpRight,
  Play,
} from "lucide-react";
import { Brand, SectionLabel } from "../components/creatoryield/Brand";
import Storefront, {
  productImages,
} from "../components/creatoryield/Storefront";
import EmailContactDialog, {
  contactEmail,
  contactHref,
} from "../components/creatoryield/EmailContactDialog";

const comparisons = [
  [
    "Make your videos and posts",
    "Build and run your shop",
  ],
  [
    "Tell us what you’d stand behind",
    "Plan the products around your channel",
  ],
  [
    "Approve every product",
    "Contact brands on your behalf",
  ],
  [
    "Keep your own links and earnings",
    "Share what the shop earns, on a split agreed up front",
  ],
];

const process = [
  {
    number: "01",
    icon: Search,
    title: "Research\nand plan.",
    copy: "We study your channel and audience, then listen. You tell us what you use and what you won’t touch. Together we plan a shop around products your audience has a reason to buy.",
    points: [
      "Channel and audience research",
      "Your approval on the product selection",
      "A product plan with a commercial purpose",
    ],
    detail: "Based on your input.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Build\nyour shop.",
    copy: "We turn the plan into a high quality website on a domain set up for your channel, properly coded and designed around your channel and personality, so it feels like yours rather than a template. Every page makes browsing easy and helps Google understand and rank your site, with responsive layouts, clear structure and technical SEO from the start. Your recommendations get a permanent home that can attract visitors and earn on days you don't post.",
    points: [
      "Fast loading, properly coded pages",
      "Responsive on phone, tablet and desktop",
      "Clean site structure and internal linking",
      "Technical SEO, indexing setup and metadata",
      "Page speed tuned for visitors and search performance",
    ],
    detail: "Built for search and speed.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Manage\nand grow.",
    copy: "We use clicks and sales to see which products earn their place. New recommendations get visibility, and proven performers stay easy to find. We keep products current and review partner rates as your shop grows.",
    points: [
      "Analytics guide product placement",
      "New mentions and older favourites work together",
      "Products and partner rates kept under review",
      "Your own live dashboard, open any time",
    ],
    detail: "We run it from here.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const openContact = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    setContactOpen(true);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="opening">
        <header className="site-header">
          <div className="shell header-inner">
            <Brand light />
            <nav
              className={`header-nav ${menuOpen ? "is-open" : ""}`}
              aria-label="Main navigation"
              id="main-navigation"
            >
              <a href="#approach" onClick={closeMenu}>
                How it works
              </a>
              <a href="#process" onClick={closeMenu}>
                What we do
              </a>
              <a href="#pricing" onClick={closeMenu}>
                Costs
              </a>
            </nav>
            <div className="header-controls">
              <a className="nav-contact header-contact" href={contactHref} onClick={openContact} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog">
                Contact us
                <ArrowUpRight size={17} />
              </a>
              <button
                className="menu-toggle"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                aria-controls="main-navigation"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </header>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-topline">
            <p className="eyebrow">
              <span className="small-dot" /> FOR UK YOUTUBERS AND INFLUENCERS
            </p>
            <span className="hero-edition">
              AFFILIATE SHOPS FOR CREATORS
            </span>
          </div>
          <h1 id="hero-title">
            A free affiliate shop
            <br /> for your channel.{" "}
            <em>
              We build it,
              <br className="mobile-break" /> run it and share the earnings.
            </em>
          </h1>
          <div className="hero-lower">
            <div className="hero-copy">
              <p className="hero-description">
                We build and run an affiliate shop for your channel at no cost to
                you. We are paid a share of what it earns.
              </p>
              <p className="hero-secondary">
                One place for the products you recommend. An income that can
                keep working between posts.
              </p>
              <div className="hero-actions">
                <a href="#approach" className="hero-explore">
                  See how it works
                  <ArrowDown size={16} />
                </a>
              </div>
              <div className="hero-assurances">
                <span>
                  <Check size={13} />
                  Free to build
                </span>
                <span>
                  <Check size={13} />
                  £0 monthly fee
                </span>
                <span>
                  <Check size={13} />
                  Your links stay yours
                </span>
              </div>
            </div>
            <Storefront />
          </div>
          <div className="hero-foot">
            <span>FOR YOUTUBERS AND INFLUENCERS</span>
            <span className="hero-foot-right">
              UK BASED
              <MoveUpRight size={16} />
            </span>
          </div>
        </section>
      </div>

      <main id="main">
        <div className="statement-band">
          <div className="shell">
            <span>One link in your bio.</span>
            <em>Every product you recommend, in one place.</em>
            <ArrowUpRight aria-hidden="true" />
          </div>
        </div>
        <section className="compound-section" id="approach">
          <div className="shell">
            <div className="compound-layout">
              <div className="compound-copy">
                <SectionLabel number="01">
                  ONE SHOP LINK
                </SectionLabel>
                <h2>
                  Old recommendations
                  <br />
                  stay easy to find.
                  <br />
                  <em>New ones go in the same shop.</em>
                </h2>
                <p>
                  A product linked in one video description is hard to find once
                  that video is old. A shop gives each product a permanent page,
                  so older recommendations can still earn commission.
                </p>
                <p>
                  You put one link in your bio, channel and descriptions. Each
                  mention can send people to the whole collection, not just the
                  latest product.
                </p>
                <a className="text-link" href="#process">
                  How it works
                  <ArrowUpRight size={18} />
                </a>
              </div>
              <div className="compound-visual">
                <div className="collection-heading">
                  <span>YOUR RECOMMENDATIONS</span>
                  <span>
                    ONE SHOP
                    <ArrowUpRight size={14} />
                  </span>
                </div>
                <div className="recommendation">
                  <div className="recommendation-image">
                    <img
                      src={productImages.camera}
                      alt="Compact camera recommended last spring"
                      loading="lazy"
                      width="110"
                      height="110"
                    />
                  </div>
                  <div className="recommendation-info">
                    <span className="timeline-date">LAST SPRING</span>
                    <h3>Camera recommended last spring</h3>
                    <p>Still listed in your shop.</p>
                  </div>
                  <span className="selling">
                    <i />
                    Still listed
                  </span>
                </div>
                <div className="recommendation">
                  <div className="recommendation-image">
                    <img
                      src={productImages.headphones}
                      alt="Headphones added after a new recommendation"
                      loading="lazy"
                      width="110"
                      height="110"
                    />
                  </div>
                  <div className="recommendation-info">
                    <span className="timeline-date">THIS WEEK</span>
                    <h3>Headphones from this week’s video</h3>
                    <p>Added to the same shop.</p>
                  </div>
                  <span className="selling new">
                    <i />
                    Just added
                  </span>
                </div>
              </div>
            </div>
            <div className="mechanism-note">
              <span className="mechanism-icon">
                <Play size={17} />
              </span>
              <p>
                <strong>How the earnings work.</strong> When someone buys
                through a tracked link in your shop, a qualifying sale can earn
                commission.
              </p>
            </div>
          </div>
        </section>

        <section className="comparison-section">
          <div className="shell comparison-layout">
            <div className="comparison-intro">
              <SectionLabel number="02">
                WHO DOES WHAT
              </SectionLabel>
              <h2>
                Who does
                <br />
                <em>what.</em>
              </h2>
              <p>
                You stay in charge of your channel and your name. We do the rest
                of the work.
              </p>
            </div>
            <div className="comparison-table">
              <div className="comparison-column ordinary">
                <div className="comparison-title">
                  <span className="comparison-kicker">
                    YOUR PART
                  </span>
                  <h3>
                    What you
                    <br />
                    do.
                  </h3>
                </div>
                {comparisons.map(([ordinary]) => (
                  <div className="comparison-row" key={ordinary}>
                    <span className="neutral-bullet" />
                    {ordinary}
                  </div>
                ))}
              </div>
              <div className="comparison-column creator">
                <div className="comparison-title">
                  <span className="comparison-kicker">OUR PART</span>
                  <h3>
                    What we
                    <br />
                    <em>do.</em>
                    <ArrowUpRight size={28} />
                  </h3>
                </div>
                {comparisons.map(([, creator]) => (
                  <div className="comparison-row" key={creator}>
                    <Check size={15} />
                    {creator}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="process-section" id="process">
          <div className="shell">
            <div className="process-heading">
              <div>
                <SectionLabel number="03">
                  THREE STAGES
                </SectionLabel>
                <h2>
                  Plan, build,
                  <br />
                  <em>then run it.</em>
                </h2>
              </div>
              <p>
                Where a brand runs an affiliate programme, we get you on it. Where it doesn’t, we approach the brand directly. We also contact brands that fit your channel about paid partnerships and product deals, and handle them from first email to signed agreement, if we can land them. You approve everything.
              </p>
            </div>
            <div className="process-list">
              {process.map(
                ({ number, icon: Icon, title, copy, points, detail }) => (
                  <article className="process-step" key={number}>
                    <div className="step-number">
                      <span>{number}</span>
                      <Icon size={25} strokeWidth={1.3} />
                    </div>
                    <div className="step-title">
                      <h3>
                        {title.split("\n").map((line, i) => (
                          <span key={line}>
                            {i > 0 && <br />}
                            {line}
                          </span>
                        ))}
                      </h3>
                      <span className="step-detail">{detail}</span>
                    </div>
                    <div className="step-body">
                      <p>{copy}</p>
                      <ul>
                        {points.map(point => (
                          <li key={point}>
                            <Check size={14} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        <section className="ownership-section" id="ownership">
          <div className="shell ownership-layout">
            <div className="ownership-title">
              <SectionLabel number="04">YOUR LINKS</SectionLabel>
              <h2>
                Your links
                <br />
                stay yours.
                <br />
                <em>We run the shop.</em>
              </h2>
              <p>
                What stays with you, and what stays with us.
              </p>
              <div className="ownership-mark" aria-hidden="true">
                <KeyRound size={32} />
                <span>
                  AGREED IN
                  <br />
                  WRITING
                </span>
              </div>
            </div>
            <div className="ownership-details">
              <div>
                <span>01</span>
                <p>
                  <strong>Your own links are yours.</strong> Anything you
                  already earn from, like your Amazon or partner links, keeps
                  paying you in full.
                </p>
              </div>
              <div>
                <span>02</span>
                <p>
                  <strong>We own the site, and you can buy it.</strong> We build,
                  host and manage the shop. If you ever want to take it over, you
                  can buy it from us on the terms in the agreement.
                </p>
              </div>
              <div>
                <span>03</span>
                <p>
                  <strong>You decide what carries your name.</strong> Nothing goes
                  in your shop that you wouldn’t stand behind.
                </p>
              </div>
              <p className="ownership-note">
                The split, your dashboard access and the buy-out terms are agreed
                in writing before we build.
              </p>
            </div>
          </div>
        </section>

        <section className="pricing-section" id="pricing">
          <div className="shell">
            <div className="pricing-heading">
              <div>
                <SectionLabel number="05">
                  COSTS AND SPLIT
                </SectionLabel>
                <h2>
                  Free to build.
                  <br />
                  Paid from
                  <br />
                  <em>what it earns.</em>
                </h2>
              </div>
              <p>
                We are paid a share of what the shop earns, and nothing else.
              </p>
            </div>
            <div className="pricing-panels">
              <article className="price-panel">
                <span className="price-label">SETUP</span>
                <strong className="price-figure">
                  £0<span>to you</span>
                </strong>
                <h3>From research to launch.</h3>
                <p>
                  We cover the research, plan and build.
                </p>
              </article>
              <article className="price-panel">
                <span className="price-label">MONTHLY AGENCY FEE</span>
                <strong className="price-figure">
                  £0<span>monthly</span>
                </strong>
                <h3>No monthly fees.</h3>
                <p>
                  Running the shop costs you nothing.
                </p>
              </article>
              <article className="price-panel price-share">
                <span className="price-label">
                  YOUR SPLIT
                  <ArrowUpRight size={23} />
                </span>
                <h3>
                  Agreed with you,
                  <br />
                  <em>up front.</em>
                </h3>
                <p>
                  Based on channel size, audience and niche, so it’s worth it for
                  both of us.
                </p>
              </article>
            </div>
            <div className="pricing-bottom">
              <p>
                Domain and hosting for the shop are covered in the agreement.
              </p>
            </div>
          </div>
        </section>

        <section className="founder-section" id="founder">
          <div className="shell founder-layout">
            <div className="founder-copy">
              <SectionLabel number="06">ABOUT</SectionLabel>
              <h2>
                Who runs
                <br />
                <em>CreatorYield.</em>
              </h2>
              <p>
                I have a background in sales, marketing and web design. I started
                CreatorYield because many creators recommend products to large
                audiences and earn very little from it. I build and run the
                shops, so creators can keep making content.
              </p>
            </div>
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="shell">
            <p className="eyebrow">GET IN TOUCH</p>
            <div className="closing-layout">
              <h2>
                Want a shop
                <br />
                <em>for your channel?</em>
              </h2>
            </div>
            <div className="closing-bottom">
              <p>
                Send us your channel link and we’ll tell you whether a shop
                would suit it.
              </p>
              <a className="action" href={contactHref} onClick={openContact} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog">
                Get in touch
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-main">
          <Brand light />
          <p>Affiliate shops for creators.</p>
          <a href="#hero-title">
            Back to top
            <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} CreatorYield</span>
          <a className="footer-email" href={contactHref} onClick={openContact} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog">{contactEmail}</a>
          <span>Free to build. Paid from what it earns.</span>
        </div>
      </footer>
      <EmailContactDialog open={contactOpen} onOpenChange={setContactOpen} />
    </>
  );
}
