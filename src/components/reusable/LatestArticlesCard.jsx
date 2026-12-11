import { Link } from "react-router";
export default function LatestArticlesCard({
  path,
  header,
  date,
  description,
  type,
}) {
  const formattedDate = new Date(date).toLocaleString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timezone: "UTC",
  });

  return (
    <article className="flex flex-col gap-2">
      <Link
        to={`/blog/${path}`}
        className="preset-5 text-n7n0 hover:opacity-70 focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none focus:rounded-lg"
      >
        {header}
      </Link>
      <p className="preset-8-i text-n6n4">{formattedDate}</p>
      {type && <p className="preset-7 text-n6n4">{description}</p>}
    </article>
  );
}
