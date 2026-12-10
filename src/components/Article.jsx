import { useParams } from "react-router";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import data from "../data.json";
import { markdownComponents } from "./MarkdownComponents.jsx";

export default function Article() {
  const { slug } = useParams();

  const article = data.find((article) => article.slug === slug);

  const formattedDate = new Date(article.publishedAt).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timezone: "UTC",
  });

  return (
    <main className="section-size ">
      <header className="mb-4 md:mb-3 flex flex-col gap-4 md:gap-3">
        <h1 className="preset-1">{article.title}</h1>
        <p className="preset-8-i text-n6n4">Published {formattedDate}</p>
      </header>
      <section className="article-content">
        <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
          {article.content}
        </Markdown>
      </section>
    </main>
  );
}
