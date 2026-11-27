import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { LineIcon } from "@/components/icons";
import { Standards } from "@/components/Panels";
import { SmartLink } from "@/components/SmartLink";
import { VideoHero } from "@/components/VideoHero";

export const metadata: Metadata = pageMeta({
  title: "About Us: Meet Our Founder and CEO | Nara Innovations",
  description:
    "Nara Innovations was founded by Meenakshi Nara, who has worked closely with law firms in the UK and India and now invests in technology for legal work.",
  path: "/about",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Meenakshi Nara",
  jobTitle: "Founder and CEO",
  image: `${site.url}/media/team/meenakshi-nara-founder.jpg`,
  worksFor: {
    "@type": "Organization",
    name: site.name,
    url: site.url,
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <VideoHero
        sub
        label="About us"
        title="A company started by someone who has seen the problem from the inside."
      />

      <section className="block model">
        <div className="wrap">
          <div className="founder">
            <figure className="founder-photo">
              <Image
                src="/media/team/meenakshi-nara-founder.jpg"
                alt="Meenakshi Nara, Founder and CEO of Nara Innovations"
                width={1087}
                height={1359}
                sizes="(max-width: 960px) 100vw, 480px"
                fetchPriority="high"
              />
              <figcaption>
                <b>Meenakshi Nara</b>
                <span>Founder and CEO</span>
              </figcaption>
            </figure>

            <div className="founder-text">
              <p className="label">Our founder</p>
              <h2>Meenakshi Nara</h2>
              <p className="founder-role">Founder and CEO, {site.shortName}</p>
              <div className="copy">
                <p>
                  Meenakshi has worked closely with the legal sector and with
                  law firms in the UK and India. Working alongside lawyers and
                  their clients, she saw how often people were worried about a
                  deadline, a form or a letter they did not fully understand,
                  and how much of a lawyer&rsquo;s day went on paperwork rather
                  than advice.
                </p>
                <p>
                  In both countries she kept seeing the same pattern. The rules
                  were clear enough, and the people involved wanted to get
                  things right, yet the tools they relied on had not kept up.
                  Important dates lived in diaries. Records lived in
                  inboxes. A single missed step could cost a business its
                  licence or a family months of waiting.
                </p>
                <p>
                  She started Nara Innovations to do something about it. The
                  company invests in and builds technology for legal and
                  compliance work, shaped by people who have seen that work up
                  close.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="block pillars">
        <div className="wrap">
          <figure className="founder-quote">
            <blockquote>
              <p>
                Good legal work depends on getting the small things right,
                every time. I want the people doing that work to have tools
                that carry some of the weight for them, so they can spend
                their time on the part only a person can do.
              </p>
            </blockquote>
            <figcaption>
              <b>Meenakshi Nara</b>
              <span>Founder and CEO</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="split">
            <div>
              <p className="label">From law to technology</p>
              <h2>
                Years of working with law firms decide what we build and how we
                build it.
              </h2>
            </div>
            <div className="copy">
              <p>
                Plenty of software is written by people who have never had to
                meet a compliance deadline. We start the other way round, with
                the job itself and the people responsible for it.
              </p>
              <p>
                That is why our first product, Compliance Guru, helps UK
                sponsor licence holders keep on top of their Home Office
                duties. It is a problem Meenakshi saw again and again, and one
                where better tools make a real difference.
              </p>
            </div>
          </div>
          <div className="msteps">
            <div>
              <LineIcon name="search" />
              <h3>Start with the real work</h3>
              <p>
                We look for tasks that legal teams, businesses and their
                clients repeat every week and still find hard to keep on top
                of.
              </p>
            </div>
            <div>
              <LineIcon name="shield" />
              <h3>Respect the rules</h3>
              <p>
                Legal work leaves no room for guesswork. Our products are
                built to support careful decisions, and the decisions stay
                with the people making them.
              </p>
            </div>
            <div>
              <LineIcon name="growth" />
              <h3>Invest for the long term</h3>
              <p>
                We back each product with our own capital and keep improving
                it for years, so the people relying on it can keep relying on
                it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block pillars">
        <div className="wrap">
          <p className="label" style={{ marginBottom: 14 }}>
            What we hold ourselves to
          </p>
          <h2 className="pillars-h">Our standards</h2>
          <Standards />
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <div className="band">
            <div>
              <p className="label">Work with us</p>
              <p className="band-t">
                Building something for the legal sector, or facing a problem
                you think technology should solve? We would like to hear from
                you.
              </p>
            </div>
            <SmartLink href="/contact" className="btn btn-light" arrow>
              Get in touch
            </SmartLink>
          </div>
        </div>
      </section>
    </>
  );
}
