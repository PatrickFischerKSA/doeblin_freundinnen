import type { Metadata } from "next";
import "./reader.css";

export const metadata: Metadata = {
  title: "Reader · Döblin Lernlandschaft"
};

export default function ReaderLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
