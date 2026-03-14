"use client"
import TextConatct from "../compontes/All/contact/TextConatct"
// import BoxContact from "../compontes/All/contact/BoxContact"
import dynamic from "next/dynamic";

const Contact = dynamic(() => import("../compontes/All/contact/BoxContact"), {
  ssr: false,
});
const contacts = () => {
  
  return (
 <>
 <TextConatct/>
 <Contact/>

      </>
  )
}

export default contacts
