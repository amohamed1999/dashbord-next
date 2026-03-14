"use client";

import dynamic from "next/dynamic";
// import BarChart from "../compontes/All/barChart/BarChart";
import TextBarChart from "../compontes/All/barChart/TextBarChart";

const Bars = dynamic(() => import("../compontes/All/barChart/BarChart"), {
  ssr: false,
});

const bar = () => {

  return (
    <>
      <TextBarChart/>
      <Bars />
    </>
  );
};

export default bar;
