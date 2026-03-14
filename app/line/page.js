"use client";
import dynamic from "next/dynamic";
import TextLines from "d:/next_15/next-app/app/compontes/All/liness/TextLines";

// هنا بنعمل Import للـ Lines بس بعد تحميل الصفحة (SSR False)
const Lines = dynamic(() => import("d:/next_15/next-app/app/compontes/All/liness/Lines"), {
  ssr: false,
});

const Line = () => {
  return (
    <>
      <TextLines />
      <Lines />
    </>
  );
};

export default Line;




// import Lines from "d:/next_15/next-app/app/compontes/All/liness/Lines";
// import TextLines from "d:/next_15/next-app/app/compontes/All/liness/TextLines";

// const line = () => {
//   return (
//     <>
//      <TextLines />
//      <Lines />
//     </>

//   )
// }

// export default line