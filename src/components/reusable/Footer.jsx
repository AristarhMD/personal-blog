import SocialList from "./SocialList";

export default function Footer() {
  return (
    <footer className="mt-8 xl:mt-12  mb-4 md:mb-5 xl:mb-8 ">
      <div className="mx-auto w-[83.64%] max-w-150 flex items-center justify-between pt-4 border-t border-n2n7">
        <p className="preset-8 text-n6n4">Made with ❤️ and ☕️</p>
        <ul className="flex items-center gap-4">
          <SocialList />
        </ul>
      </div>
    </footer>
  );
}
