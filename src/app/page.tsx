import Field from "@/components/field/Field";
import Chapters from "@/components/field/Chapters";
import Resume from "@/components/field/Resume";

export default function Home() {
  return (
    <>
      <Field />
      <div aria-hidden className="vignette pointer-events-none fixed inset-0 z-[5]" />
      <Chapters />
      <Resume />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[40]" />
    </>
  );
}
