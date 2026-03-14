"use client";
import dynamic from "next/dynamic";

import TextFaq from "../compontes/All/Faqq/TextFaq";
// import BoxFaq from "../compontes/All/Faqq/BoxFaq";

const Faqeeee = dynamic(() => import("../compontes/All/Faqq/BoxFaq"), {
  ssr: false,
});

export default function ControlledAccordions() {
  
  return (
    <>
   <TextFaq/>
   <Faqeeee/>
      </>
  );
}
