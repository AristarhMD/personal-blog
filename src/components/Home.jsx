import { Link } from "react-router";
import SocialList from "./reusable/SocialList";
import LatestArticlesCard from "./reusable/LatestArticlesCard";
import data from "../data.json";
import Divider from "./reusable/Divider";

export default function Home() {
  return (
    <main className="section-size flex flex-col gap-8 xl:gap-12">
      <section className="flex flex-col gap-6">
        <h1 className="self-start preset-2  relative z-1 text-n7n0 after:home-bar">
          Hi, I’m Paulina 👋
        </h1>
        <p className="preset-7 text-n6n4">
          I’m on a journey to become a front-end web developer. I love building
          little projects, trying out new coding techniques, and sharing what I
          learn along the way. When I’m not at my desk, you’ll find me reading,
          hiking through the mountains, or challenging myself on rock-climbing
          walls.
          <br />
          <br />I started this blog to document my progress, keep myself
          accountable, and hopefully inspire anyone else who’s learning to code.
          Welcome to my corner of the internet, and thanks for stopping by!
        </p>

        <ul className="flex items-center gap-3">
          <SocialList type="home" />
        </ul>
      </section>
      <Divider />
      <section className="flex flex-col gap-8 ">
        <h2 className="self-start preset-2 text-n7n0 relative after:article-bar">
          Latest Articles
        </h2>
        <div className="flex flex-col items-start gap-6">
          {data.slice(0, 5).map((article) => (
            <LatestArticlesCard
              key={article.slug}
              path={article.slug}
              header={article.title}
              date={article.publishedAt}
            />
          ))}
        </div>
        <Link
          to="/blog"
          className="self-start relative after:desk-nav-bar preset-6 text-n7n0 hover:opacity-70 focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none focus:rounded-lg"
        >
          View all articles
        </Link>
      </section>
    </main>
  );
}
