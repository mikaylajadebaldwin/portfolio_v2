import { NextProject } from "../components/NextProject";

// Wraps every project page: the page itself, then the "Next project" section at the end.
export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <NextProject />
    </>
  );
}
