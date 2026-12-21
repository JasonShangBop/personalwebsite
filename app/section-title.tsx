export function SectionTitle({
  en,
  children,
}: {
  en: string;
  children: React.ReactNode;
}) {
  return (
    <h1 className="sectionTitle">
      <span className="file-label">{children}</span>
      <span lang="en">{en}</span>
    </h1>
  );
}
