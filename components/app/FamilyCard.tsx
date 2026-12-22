export default function FamilyCard({ hospital, status, mins, link }: { hospital: string; status: string; mins: number; link?: string }) {
  return (
    <div className="rounded-[140px_140px_32px_32px] bg-neutral px-6 pt-12 pb-6 text-center text-primary">
      <p className="text-sm text-secondary">Your family member is going to</p>
      <p className="mt-1 text-2xl font-medium">{hospital}</p>
      <p className="mt-4 text-6xl font-medium">{mins > 0 ? mins : '✓'}</p>
      <p className="text-secondary">{mins > 0 ? 'minutes to arrival' : 'arrived'}</p>
      <p className="mt-4 inline-block rounded-full bg-tertiary px-4 py-1.5 font-medium">{status}</p>
      {link && <p className="mt-4"><a className="font-medium break-all text-primary" href={link} target="_blank">Family tracking link: {link}</a></p>}
    </div>
  );
}
