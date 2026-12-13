import Field from "@/components/field/Field";
import Chapters from "@/components/field/Chapters";

export default function Home() {
  return (
    <>
      <Field />
      <div aria-hidden className="vignette pointer-events-none fixed inset-0 z-[5]" />
      <Chapters />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[40]" />
    </>
  );
}
