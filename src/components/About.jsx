import SocialList from "./reusable/SocialList";

export default function About() {
  return (
    <main>
      <section className="section-size about-section">
        <h1 className="preset-2 text-n7n0 relative after:home-bar self-start">
          About Me
        </h1>
        <div className="flex flex-col items-start gap-6">
          <p>
            Hi, I’m Paulina! Ever since I can remember, I’ve had a passion for
            creativity and problem-solving. That’s what led me to the world of
            front-end web development. There’s something magical about seeing an
            idea come to life in the browser—whether it’s a simple layout
            experiment or a complex interface for a bigger project.
          </p>
          <p>
            When I’m not coding, I love getting lost in a good book. My taste is
            pretty eclectic: I’ll happily read everything from fantasy novels to
            biographies of tech pioneers. Reading helps me unwind and often
            sparks new ideas for my coding projects.
          </p>
          <p>
            Another big passion of mine is the great outdoors. Hiking allows me
            to disconnect from the digital world and reconnect with nature. I
            love challenging hikes with rewarding views at the top. And if I’m
            not on the trails, you might catch me rock climbing. The combination
            of mental focus and physical endurance is a perfect parallel to
            tackling tough coding challenges!
          </p>
          <p>Some of my favorite books:</p>

          <ul className="list-disc ml-6">
            <li>
              <p>
                <strong>“The Pragmatic Programmer”</strong> by Andrew Hunt and
                David Thomas (for helpful insights into software development)
              </p>
            </li>
            <li>
              <p>
                <strong>“Ready Player One”</strong> by Ernest Cline (for some
                futuristic escapism)
              </p>
            </li>
            <li>
              <p>
                <strong>“The Hobbit”</strong> by J.R.R. Tolkien (for a bit of
                fantasy fun)
              </p>
            </li>
            <li>
              <p>
                <strong>“Educated”</strong> by Tara Westover (for incredible
                inspiration)
              </p>
            </li>
          </ul>

          <p>
            I absolutely love my workspace as a place that inspires me to do my
            best work, so I thought I’d share it with you:
          </p>
        </div>

        <div className="rounded-md overflow-hidden">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet="./images/image-workspace-large.jpg"
            />
            <img
              src="./images/image-workspace-small.jpg"
              alt="Photo of the working place with table, monitor and shelfs"
            />
          </picture>
        </div>

        <p>
          I hope this blog not only documents my growth but also helps others
          see that coding can be for everyone. Thanks for joining me on this
          journey!
        </p>

        <div className="flex flex-col gap-4 items-start">
          <h2 className="preset-4 text-n7n0">Follow me</h2>
          <ul className="flex items-start gap-3">
            <SocialList type="btn" />
          </ul>
        </div>
      </section>
    </main>
  );
}
