"use client"
import TextInov from "../compontes/All/invoisss/TextInov"
// import BoxInvo from "../compontes/All/invoisss/BoxInvo"

import dynamic from "next/dynamic";
const Invo = dynamic(() => import("../compontes/All/invoisss/BoxInvo"), {
  ssr: false,
});

const invoices = () => {
   
  return (

    <>
    <TextInov/>
    <Invo/>
      </>
  )
}

export default invoices
