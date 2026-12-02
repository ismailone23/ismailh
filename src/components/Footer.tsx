export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-surface-stroke w-full">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col md:flex-row justify-between items-center gap-gutter">
        <div className="flex items-center gap-2.5 group cursor-default">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-surface-container border border-surface-stroke text-primary transition-colors duration-150 group-hover:bg-primary-container group-hover:text-surface-container-low">
            <span className="brand-mark size-4" aria-hidden="true" />
          </div>
          <span className="font-headline-md text-lg font-medium text-text-primary">
            ismail
            <span className="text-text-muted font-normal">_</span>
          </span>
        </div>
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
        <div className="text-text-muted font-body-md text-sm text-center md:text-right">
          © {new Date().getFullYear()} Ismail Hossain
        </div>
      </div>
    </footer>
  );
}
