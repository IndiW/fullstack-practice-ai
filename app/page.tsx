import { getDailyProblem } from "@/lib/data/daily-problems";
import CodeEditor from "./components/code-editor";
export default async function Home() {
  const problem = await getDailyProblem();

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex w-full flex-col">
          <h1 className="text-lg font-bold">Daily Problem</h1>
          <p>{problem}</p>
          <CodeEditor />
        </div>
      </main>
    </div>
  );
}
