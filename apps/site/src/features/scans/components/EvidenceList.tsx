type Props = { evidence: Record<string, string>[] };

export function EvidenceList({ evidence }: Props) {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {evidence.map((item, index) => (
        <li key={index}>
          <dl className="flex flex-col">
            {Object.entries(item).map(([key, value]) => (
              <div key={key} className="flex gap-3">
                <dt className="font-semibold">{key}</dt>
                <dd className="break-words font-mono">{value}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}
