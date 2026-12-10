import { Children, isValidElement } from "react";
import Divider from "./reusable/Divider.jsx";

// Made with AI... don't ask :D

const getText = (node) => {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getText).join("");
  if (isValidElement(node)) return getText(node.props.children);
  return "";
};

const lightbulb = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="13"
    height="19"
    fill="none"
    viewBox="0 0 13 19"
  >
    <path
      fill="#008531"
      d="M6.688 3.063c.28 0 .562.28.562.562a.578.578 0 0 1-.563.563 2.243 2.243 0 0 0-2.25 2.25.578.578 0 0 1-.562.562.555.555 0 0 1-.563-.563c0-1.828 1.512-3.375 3.376-3.375ZM3.874 16.422v-1.547h5.59v1.547c0 .105-.035.21-.07.316l-.88 1.266a.512.512 0 0 1-.456.246H5.28a.512.512 0 0 1-.457-.246l-.879-1.266c-.07-.105-.07-.21-.07-.316ZM6.688.25a6.197 6.197 0 0 1 6.187 6.188c0 1.582-.598 2.988-1.547 4.078-.598.668-1.512 2.074-1.828 3.234H7.812c0-.14.036-.352.07-.492.177-.633.81-2.285 2.18-3.832.704-.844 1.126-1.899 1.126-2.989 0-2.46-2.04-4.5-4.5-4.5-2.426 0-4.536 1.934-4.5 4.5 0 1.09.386 2.145 1.09 2.989 1.406 1.582 2.003 3.199 2.179 3.832.07.176.07.351.07.492H3.84c-.317-1.16-1.23-2.566-1.828-3.234A6.138 6.138 0 0 1 .5 6.437C.5 3.168 3.066.25 6.688.25Z"
    />
  </svg>
);

const triangleAlet = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="20"
    fill="none"
    viewBox="0 0 22 20"
  >
    <path
      fill="#EA9806"
      d="M9.219 8.457c0-.246.176-.457.422-.457h1.933c.246 0 .422.21.422.457l-.246 3.938c0 .21-.21.386-.422.386H9.887c-.246 0-.422-.14-.422-.386l-.246-3.938Zm2.883 6.293c0 .844-.668 1.477-1.477 1.477-.844 0-1.477-.633-1.477-1.477 0-.809.633-1.477 1.477-1.477.809 0 1.477.668 1.477 1.477Zm-.036-12.656 8.438 14.66c.633 1.125-.176 2.496-1.477 2.496H2.187c-1.3 0-2.109-1.406-1.476-2.496l8.437-14.66c.633-1.125 2.286-1.09 2.918 0ZM2.363 17.28c-.105.14 0 .282.176.282h16.137c.176 0 .281-.141.176-.282L10.8 3.29c-.106-.14-.281-.14-.387 0l-8.05 13.992Z"
    />
  </svg>
);

const info = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="17"
    fill="none"
    viewBox="0 0 16 17"
  >
    <path
      fill="#75B0DE"
      d="M15.75 2.063v12.374c0 .95-.773 1.688-1.688 1.688H1.688c-.95 0-1.688-.738-1.688-1.688V2.063C0 1.147.738.375 1.688.375h12.374c.915 0 1.688.773 1.688 1.688Zm-1.688 12.164V2.273a.227.227 0 0 0-.21-.21H1.898c-.14 0-.21.105-.21.21v11.954c0 .14.07.21.21.21h11.954c.105 0 .21-.07.21-.21ZM7.875 3.398c.809 0 1.477.668 1.477 1.477 0 .844-.668 1.477-1.477 1.477-.844 0-1.477-.633-1.477-1.477 0-.809.633-1.477 1.477-1.477Zm1.969 8.93c0 .246-.211.422-.422.422H6.328a.406.406 0 0 1-.422-.422v-.844c0-.21.176-.421.422-.421h.422v-2.25h-.422a.406.406 0 0 1-.422-.422v-.844c0-.211.176-.422.422-.422h2.25c.211 0 .422.21.422.422v3.516h.422c.21 0 .422.21.422.421v.844Z"
    />
  </svg>
);

const CALLOUTS = {
  tip: {
    icon: lightbulb,
    tone: "border-tip-border bg-tip-bg text-tip-text",
  },
  warning: {
    icon: triangleAlet,
    tone: "border-warning-border bg-warning-bg text-warning-text",
  },
  information: {
    icon: info,
    tone: "border-info-border bg-info-bg text-info-text",
  },
};

function Blockquote({ children }) {
  const nodes = Children.toArray(children);
  const firstP = nodes.find((n) => isValidElement(n) && n.type === "p");

  if (firstP) {
    const pChildren = Children.toArray(firstP.props.children);
    const strong = pChildren.find(
      (c) => isValidElement(c) && c.type === "strong",
    );
    const title = strong ? getText(strong).trim() : "";
    const match = title.match(/^(Tip|Warning|Information)\s*:/i);

    if (match) {
      const { icon, tone } = CALLOUTS[match[1].toLowerCase()];

      const restOfFirstP = pChildren.filter(
        (c) => c !== strong && !(isValidElement(c) && c.type === "br"),
      );
      const body = [...restOfFirstP, ...nodes.filter((n) => n !== firstP)];

      return (
        <aside
          role="note"
          className={`my-6 rounded-lg border px-5 py-4 grid grid-cols-[min-contenet_1fr] gap-x-2 ${tone}`}
        >
          {icon}
          <div className="mb-2 flex flex-col items-start gap-2 font-sans font-semibold col-start-2">
            <strong>{title}</strong>
            {body.length > 0 && <p className="callout-body">{body}</p>}
          </div>
        </aside>
      );
    }
  }

  // Falls through to .article-content blockquote styles
  return <blockquote>{children}</blockquote>;
}

export const markdownComponents = {
  hr: () => <Divider />,

  a: ({ href, children, ...props }) => {
    const isExternal = /^https?:\/\//.test(href || "");
    return (
      <a
        href={href}
        {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      >
        {children}
      </a>
    );
  },

  blockquote: Blockquote,

  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-n3n8">
      <table className="w-full border-collapse text-base">{children}</table>
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-n2n3 bg-n1n9 px-4 py-3 text-left font-semibold text-n7n0"
      {...props}
    />
  ),
  td: (props) => (
    <td
      className="border-b border-n2n7 px-4 py-2.5 text-n6n4 last:border-b-0"
      {...props}
    />
  ),

  img: ({ src, alt }) => (
    <figure className="my-6">
      <img
        src={src}
        alt={alt || ""}
        loading="lazy"
        className="block h-auto w-full rounded-lg"
      />
      {alt && (
        <figcaption className="preset-8 mt-2 text-center text-n6n4">
          {alt}
        </figcaption>
      )}
    </figure>
  ),
};
