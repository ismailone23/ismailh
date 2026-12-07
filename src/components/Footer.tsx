import { FluidType } from "./ui/fluid-type";

export default function Footer() {
  return (
    <footer className="relative isolate w-full bg-surface-container-lowest">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-16 bg-linear-to-b from-background/80 to-transparent"
      />
      <div className="relative z-10 mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="h-36 overflow-hidden sm:h-44 md:h-52">
          <FluidType
            lines={["Ismail Hossain"]}
            colors={["#244f96", "#8dccff", "#9d5344", "#e7a46d"]}
            spill={0.12}
            linger={1.2}
            swirl={0.8}
            aberration={32}
            className="font-headline-md text-[clamp(3rem,12vw,10rem)] font-semibold tracking-[-0.04em]"
          />
        </div>
      </div>
      <div className="relative z-10 mx-auto flex max-w-container-max flex-col items-center gap-6 px-margin-mobile py-12 md:flex-row md:justify-between md:px-margin-desktop">
        <div className="flex items-center gap-6">
          <a
            className="text-text-muted hover:text-text-primary transition-colors duration-150 font-body-md text-sm"
            href="https://github.com/ismailone23"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="text-text-muted hover:text-text-primary transition-colors duration-150 font-body-md text-sm"
            href="https://www.linkedin.com/in/ismailone23/"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="text-text-muted hover:text-text-primary transition-colors duration-150 font-body-md text-sm"
            href="https://x.com/ismailh_01"
            target="_blank"
          >
            Twitter
          </a>
          <a
            className="text-text-muted hover:text-text-primary transition-colors duration-150 font-body-md text-sm"
            href="mailto:ismailhsan45@gmail.com"
          >
            Email
          </a>
        </div>
        <div className="text-center font-body-md text-sm text-text-muted">
          © {new Date().getFullYear()} Ismail Hossain
        </div>
      </div>
    </footer>
  );
}
