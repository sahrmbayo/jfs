type Props = { title: string; body: string[]; winnerName: string };

/** Unity-phase message supporting the party's chosen flagbearer. */
export function UnityMessage({ title, body, winnerName }: Props) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 id="unity-heading" className="text-2xl font-bold text-ink-900 sm:text-3xl">
        {title}
      </h2>
      <p className="mt-4 text-xl font-semibold text-primary-800">{winnerName}</p>
      <div className="mt-6 space-y-4 text-lg text-ink-700">
        {body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}
