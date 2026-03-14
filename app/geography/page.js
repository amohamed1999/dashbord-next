"use client";
import dynamic from "next/dynamic";
// import Geogra from "../compontes/All/geograaa/Geogra";
import TextGeo from "../compontes/All/geograaa/TextGeo";

const GeoGRAA = dynamic(() => import("../compontes/All/geograaa/Geogra"), {
  ssr: false,
});
const geography = () => {

  return (
    <>
    <TextGeo/>
      <GeoGRAA />
    </>
  );
};

export default geography;
