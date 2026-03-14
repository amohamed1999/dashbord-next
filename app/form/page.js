"use client";
import TextForm from "../compontes/All/forms/TextForm";
// import BoxForm from "../compontes/All/forms/BoxForm";
import dynamic from "next/dynamic";

const BoxFormss = dynamic(() => import("../compontes/All/forms/BoxForm"), {
  ssr: false,
});
const Form = () => {
  

  return (
    <>
    <TextForm/>
    <BoxFormss/>
 
    </>
  );
}

export default Form;
