// import BoxCalender from "../compontes/All/Calendeer/BoxCalender"
"use client"
import dynamic from "next/dynamic";

const Calender = dynamic(() => import("../compontes/All/Calendeer/BoxCalender"), {
  ssr: false,
});
export default function CalendarPage() {
  

  return (
   <Calender/>
  )
}


























































































//!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!! 
// "use client"

// import { useState } from "react"
// import FullCalendar from "@fullcalendar/react"
// import dayGridPlugin from "@fullcalendar/daygrid"
// import interactionPlugin from "@fullcalendar/interaction" // مهم عشان نقدر نضغط ع الأيام
// import timeGridPlugin from "@fullcalendar/timegrid"
// import { toast } from "react-toastify"

// export default function CalendarPage() {
//   const [events, setEvents] = useState([])

//   const handleDateClick = (info) => {
//     const title = prompt("اكتب عنوان الحدث:")
//     if (title) {
//       const newEvent = {
//         id: String(new Date().getTime()),
//         title,
//         date: info.dateStr,
//       }
//       setEvents((prev) => [...prev, newEvent])
//       toast.success("تم إضافة الحدث")
//     }
//   }

//   const handleEventClick = (info) => {
//     const options = prompt("اكتب 'delete' لحذف الحدث أو اكتب عنوان جديد للتعديل:", info.event.title)
//     if (options === null) return

//     if (options.toLowerCase() === "delete") {
//       const confirmDelete = confirm("هل أنت متأكد من حذف الحدث؟")
//       if (confirmDelete) {
//         setEvents((prev) => prev.filter((e) => e.id !== info.event.id))
//         toast.error("تم حذف الحدث")
//       }
//     } else {
//       const updated = events.map((e) =>
//         e.id === info.event.id ? { ...e, title: options } : e
//       )
//       setEvents(updated)
//       toast.success("تم تعديل الحدث")
//     }
//   }

//   return (
//     <div className="p-4">
//       <FullCalendar
//         plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin]}
//         initialView="dayGridMonth"
//         dateClick={handleDateClick}
//         eventClick={handleEventClick}
//         events={events}
//         locale="en"
//         height="auto"
//         editable={true}
//       />
//     </div>
//   )
// }
