import { Alert, CategoryScoreBar, CodeBlock } from "@saturn/ui";
import type { Report } from "../../../api/types";
import { ScanScore } from "../ScanScore";
import { FindingCard } from "./FindingCard";

type Props = { report: Report };

export function ScanReport({ report }: Props) {
  const { summary, category_scores, findings, combined_fix_prompt } = report;
  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <ScanScore scan={report} size="lg" />
        <h2 className="text-xl font-semibold">{summary.headline}</h2>
        <p>{summary.counts}</p>
      </header>

      {summary.top_priorities.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Fix these first</h2>
          <ol className="list-decimal pl-6">
            {summary.top_priorities.map((priority) => (
              <li key={priority}>{priority}</li>
            ))}
          </ol>
        </section>
      )}

      {(summary.strongest_area || summary.weakest_area) && (
        <div className="flex flex-col gap-1">
          {summary.strongest_area && <p>{summary.strongest_area}</p>}
          {summary.weakest_area && <p>{summary.weakest_area}</p>}
        </div>
      )}

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Category scores</h2>
        {category_scores.map(({ category, label, score }) => (
          <CategoryScoreBar key={category} label={label} score={score} />
        ))}
      </section>

      {findings.length > 0 ? (
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Findings</h2>
          {findings.map((finding) => (
            <FindingCard key={finding.id} finding={finding} />
          ))}
        </section>
      ) : (
        <Alert tone="success">We found no issues in this scan.</Alert>
      )}

      {combined_fix_prompt && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Fix everything at once</h2>
          <CodeBlock
            wrap
            label="Combined fix prompt"
            copyLabel="Copy combined prompt"
            value={combined_fix_prompt}
          />
        </section>
      )}

      <Alert tone="info">{summary.not_covered}</Alert>
    </div>
  );
}
