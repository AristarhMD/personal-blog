import { useState } from "react";
const EMAILREGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function Newsletter() {
  const [status, setStatus] = useState({ invalid: null, message: null });

  const errorIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="15"
      fill="none"
      viewBox="0 0 14 15"
    >
      <path
        fill="#F04438"
        d="M7 .469c3.719 0 6.781 3.062 6.781 6.781 0 3.746-3.062 6.781-6.781 6.781A6.78 6.78 0 0 1 .219 7.25C.219 3.531 3.254.469 7 .469Zm0 12.25a5.467 5.467 0 0 0 5.469-5.469c0-3.008-2.461-5.469-5.469-5.469A5.467 5.467 0 0 0 1.531 7.25 5.45 5.45 0 0 0 7 12.719Zm0-9.242c.629 0 1.148.52 1.148 1.148 0 .656-.52 1.148-1.148 1.148a1.121 1.121 0 0 1-1.148-1.148c0-.629.492-1.148 1.148-1.148Zm1.531 6.945a.332.332 0 0 1-.328.328H5.797a.316.316 0 0 1-.328-.328v-.656c0-.164.136-.329.328-.329h.328v-1.75h-.328a.316.316 0 0 1-.328-.328v-.656c0-.164.136-.328.328-.328h1.75c.164 0 .328.164.328.328v2.734h.328c.164 0 .328.165.328.329v.656Z"
      />
    </svg>
  );

  const successIcon = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="15"
      fill="none"
      viewBox="0 0 14 15"
    >
      <path
        fill="#008531"
        d="M7 .469c3.719 0 6.781 3.062 6.781 6.781 0 3.746-3.062 6.781-6.781 6.781A6.78 6.78 0 0 1 .219 7.25C.219 3.531 3.254.469 7 .469ZM7 1.78A5.467 5.467 0 0 0 1.531 7.25 5.45 5.45 0 0 0 7 12.719a5.467 5.467 0 0 0 5.469-5.469c0-3.008-2.461-5.469-5.469-5.469Zm3.828 3.582c.11.11.11.328 0 .465l-4.73 4.676a.315.315 0 0 1-.465 0L3.145 7.988c-.11-.11-.11-.328 0-.465l.628-.601a.315.315 0 0 1 .465 0l1.64 1.64 3.856-3.828c.137-.136.356-.136.465 0l.63.63Z"
      />
    </svg>
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailFromForm = e.target.email.value.trim();
    if (emailFromForm === "") {
      setStatus({ invalid: true, message: "This field can't be empty." });
      return;
    }

    if (!EMAILREGEX.test(emailFromForm)) {
      setStatus({
        invalid: true,
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({
      invalid: false,
      message: "You’re subscribed! Check your inbox for updates.",
    });
  };

  const borderStyle =
    status.invalid === null
      ? "border-n3n6"
      : status.invalid
        ? "border-r6r4"
        : "border-g7g5";

  return (
    <main>
      <section className="section-size flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h1 className="preset-2 text-n7n0">Newsletter</h1>
          <p className="preset-7 text-n6n4">
            Want to stay updated on my latest articles, coding tutorials, and
            personal adventures? Sign up for my newsletter! It’s a simple way to
            keep track of new posts and occasional coding tips I discover. Just
            drop your email in the sign-up box, and I’ll send you updates
            whenever there’s something new to share.
          </p>

          <h2 className="preset-5 text-n7n0">
            I’d love to have you along for the ride and also hear about your own
            journey!
          </h2>
        </div>

        <form action="#" noValidate onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4 mb-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="preset-7 text-n7n0">
                Email Address
              </label>
              <input
                aria-invalid={status.invalid === true}
                type="email"
                name="email"
                id="email"
                placeholder="email@example.com"
                className={` px-4 py-3 preset-7 cursor-pointer bg-n0n8  border ${borderStyle}  rounded-[10px] placeholder:text-n7n0 placeholder:opacity-50 hover:bg-n2n7 focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none   `}
              />
              {status.message && (
                <p
                  role={status.invalid ? "alert" : "status"}
                  className={`flex items-center gap-2 preset-8 ${status.invalid ? "text-r6r4" : "text-g7g5"} `}
                >
                  {status.invalid ? errorIcon : successIcon} {status.message}
                </p>
              )}
            </div>
            <button className="self-start cursor-pointer text-neutral-900 px-6 py-3 rounded-[10px] bg-blue-500 hover:bg-blue-700 preset-6 focus:ring-offset-2 focus:ring-offset-n1n9 focus:ring-2 focus:ring-blue-800 focus:outline-none">
              Stay updated
            </button>
          </div>
          <p className="preset-8 text-n6n4">
            Unsubscribe anytime. No spam, I promise 🙂
          </p>
        </form>
      </section>
    </main>
  );
}
