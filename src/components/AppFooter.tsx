import GitHubIcon from "./icons/GitHubIcon";

const REPO_URL = "https://github.com/kavryn/archiverua";
// Opens the form in .github/ISSUE_TEMPLATE/feedback.yml.
const FEEDBACK_URL = `${REPO_URL}/issues/new?template=feedback.yml`;

export default function AppFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-100 px-4 py-4 sm:px-16">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-end">
        <a
          href={FEEDBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >Повідомити про проблему або запропонувати ідею</a>
        <p className="flex items-center gap-1.5 text-sm text-zinc-600">
          <GitHubIcon className="h-3.5 w-3.5 shrink-0 fill-current text-zinc-900" />
          Код доступний на{" "}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >GitHub</a>
        </p>
      </div>
    </footer>
  );
}
