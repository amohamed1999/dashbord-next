"use client";

import dynamic from "next/dynamic";
import TextBie from "../compontes/All/Bieee/TextBie";

const Pies = dynamic(() => import("../compontes/All/Bieee/Bie"), {
  ssr: false,
});

const pie = () => {

  return (
    <>
     <TextBie/>
      <Pies />
    </>
  );
};

export default pie;
