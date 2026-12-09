import { Link } from "react-router";
export default function LatestArticlesCard({ path, header, date }) {
  const formattedDate = new Date(date).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timezone: "UTC",
  });

  return (
    <article className="flex flex-col gap-2">
      <Link to={path} className="preset-5 text-n7n0 hover:opacity-70">
        {header}
      </Link>
      <p className="preset-8-i text-n6n4">{formattedDate}</p>
    </article>
  );
}
