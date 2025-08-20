import { ReactNode } from "react";

export default function RelatoriosLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="relatorios-layout">{children}</div>;
}
