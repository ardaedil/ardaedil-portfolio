import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const tsaAlbums = "https://ardaedil.github.io/tsa-website/events.html";
const tsaPhotos = [
  {
    src: "/leadership/tsa-rooftop-mangal.webp",
    alt: "Turkish Student Association members with a Turkish flag on the Vic South rooftop at sunset",
    caption: "Welcome barbecue at Vic South",
  },
  {
    src: "/leadership/tsa-intramural-soccer.webp",
    alt: "TSA intramural soccer players in yellow jerseys on the field at night",
    caption: "TSA intramural soccer",
  },
];

export default function PortfolioLeadership() {
  return (
    <section id="leadership" className="ed-section" aria-labelledby="leadership-title">
      <div className="ed-section-title">
        <h2 id="leadership-title">Leadership &amp; organizations</h2>
      </div>
      <div className="ed-leadership">
        <article className="ed-leadership-feature">
          <div className="ed-leadership-copy">
            <p className="ed-label">President</p>
            <h3>Turkish Student Association</h3>
            <p>I lead the student board and help organize cultural events that bring the Turkish community and the wider Michigan campus together.</p>
            <a className="ed-textlink" href={tsaAlbums}>
              TSA event albums <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="ed-leadership-gallery">
            {tsaPhotos.map((photo) => (
              <figure key={photo.src}>
                <div className="ed-leadership-photo">
                  <Image src={photo.src} alt={photo.alt} fill
                    sizes="(max-width: 430px) calc(100vw - 42px), (max-width: 850px) 46vw, 360px" />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </article>
        <article className="ed-leadership-copy">
          <header className="ed-leadership-brand">
            <Image src="/leadership/mset-logo.webp" alt="" width={320} height={320} unoptimized />
            <div>
              <p className="ed-label">Club treasurer</p>
              <h3>Michigan Sports Engineering and Technology <span>(M-SET)</span></h3>
            </div>
          </header>
          <p>I research university grants and corporate sponsorships, track application deadlines, and prepare sponsor outreach. I budget for the materials, equipment, and testing our student teams need to build sports engineering prototypes.</p>
        </article>
        <article className="ed-leadership-copy">
          <header className="ed-leadership-brand">
            <Image src="/leadership/ifi-logo.webp" alt="" width={320} height={320} unoptimized />
            <div>
              <p className="ed-label">University of Michigan technology consulting club</p>
              <h3>Innovation for Impact <span>(IFI)</span></h3>
            </div>
          </header>
          <p>I contribute to student software projects. On Lore, I built mobile flows in React Native and Expo and connected them to Django REST APIs.</p>
          <a className="ed-textlink" href="https://innovation-for-impact.github.io/">
            Innovation for Impact <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
