import { VscGithubInverted } from "react-icons/vsc";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Rajath Shettigar
          </h1>
          <p className="max-w-lg text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Software Engineer who is trying to understand systems. Currently
            exploring{" "}
            <a
              href="https://google.com/search?q=rajath+shettigar"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Search
            </a>{" "}
            and{" "}
            <a
              href="https://google.com"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Distributed Systems.
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium flex-row mt-10">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="https://github.com/rajathshttgr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <VscGithubInverted width={26} height={26} />
            GitHub
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://www.linkedin.com/in/rajathshttgr"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </main>
    </div>
  );
}
