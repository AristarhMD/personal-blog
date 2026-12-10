import data from "../data.json";
import Divider from "./reusable/Divider";
import LatestArticlesCard from "./reusable/LatestArticlesCard";

export default function Blog() {
  return (
    <main>
      <section className="section-size flex flex-col items-center gap-6">
        <div className="flex flex-col items-start gap-1.5">
          <h1 className="preset-2 text-n7n0 relative after:article-bar">
            My Articles
          </h1>
          <p className="preset-7 text-n6n4">
            Below are all my recent blog posts. Click on any title to read the
            full article.
          </p>
        </div>
        <div className="flex flex-col gap-5">
          {data.map((article) => {
            return (
              <>
                <Divider />
                <LatestArticlesCard
                  key={article.slug}
                  path={article.slug}
                  header={article.title}
                  date={article.publishedAt}
                  description={article.description}
                  type="card"
                />
              </>
            );
          })}
        </div>
      </section>
    </main>
  );
}
