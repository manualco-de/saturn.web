import { Card, CodeBlock, SeverityTag } from "@saturn/ui";
import type { Finding } from "../../../api/types";
import { EvidenceList } from "./EvidenceList";

type Props = { finding: Finding };

export function FindingCard({ finding }: Props) {
  return (
    <Card
      aria-label={finding.title}
      title={finding.title}
      actions={<SeverityTag severity={finding.severity} />}
    >
      <p>{finding.explanation}</p>
      {finding.evidence.length > 0 && (
        <EvidenceList evidence={finding.evidence} />
      )}
      <CodeBlock
        wrap
        label="Fix prompt"
        copyLabel="Copy fix prompt"
        value={finding.fix_prompt}
      />
    </Card>
  );
}
