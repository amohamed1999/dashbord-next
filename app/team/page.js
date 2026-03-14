"use client"
import TextTeam from "../compontes/All/Teamess/TextTeam"
// import BoxTeam from "../compontes/All/Teamess/BoxTeam"
import dynamic from "next/dynamic";
const Tee = dynamic(() => import("../compontes/All/Teamess/BoxTeam"), {
  ssr: false,
});
const team = () => {
  return (<>
    <>
    <TextTeam/>
   <Tee/>
      </>
  </>
  )
}

export default team