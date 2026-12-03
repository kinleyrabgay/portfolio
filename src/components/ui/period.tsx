/** Closes a heading with the signal-coloured full stop - the site's mark. */
export function Period({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <span className="text-signal">.</span>
    </>
  );
}
