
"use client"

import { useState, useEffect } from "react"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import interactionPlugin from "@fullcalendar/interaction" // مهم للـ drag and drop
import timeGridPlugin from "@fullcalendar/timegrid"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"


const BoxCalender = () => {


    const [events, setEvents] = useState([])

    // استرجاع الأحداث من localStorage عند تحميل الصفحة
    useEffect(() => {
      const savedEvents = localStorage.getItem("events")
      if (savedEvents) {
        setEvents(JSON.parse(savedEvents))
      }
    }, [])
  
    // حفظ الأحداث في localStorage بعد التعديل أو الإضافة
    const saveEventsToLocalStorage = (events) => {
      localStorage.setItem("events", JSON.stringify(events))
    }
  
    // دالة إضافة حدث جديد
    const handleDateClick = (info) => {
      const title = prompt("اكتب عنوان الحدث:")
      if (title) {
        const newEvent = {
          id: String(new Date().getTime()), // استخدم timeStamp كـ id فريد
          title,
          date: info.dateStr, // استخدام التاريخ فقط
        }
        const updatedEvents = [...events, newEvent]
        setEvents(updatedEvents)
        saveEventsToLocalStorage(updatedEvents) // حفظ الأحداث في localStorage
        toast.success("تم إضافة الحدث بنجاح!")
      }
    }
  
    // دالة تعديل أو حذف الحدث
    const handleEventClick = (info) => {
      const options = prompt(
        "اكتب 'delete' لحذف الحدث أو اكتب عنوان جديد للتعديل:",
        info.event.title
      )
      if (options === null) return
  
      if (options.toLowerCase() === "delete") {
        const confirmDelete = confirm("هل أنت متأكد من حذف الحدث؟")
        if (confirmDelete) {
          const updatedEvents = events.filter((e) => e.id !== info.event.id)
          setEvents(updatedEvents)
          saveEventsToLocalStorage(updatedEvents) // حفظ الأحداث بعد الحذف
          toast.error("تم حذف الحدث بنجاح!")
        }
      } else {
        const updatedEvent = { ...info.event, title: options }
        info.event.setProp("title", options)
        const updatedEvents = events.map((event) =>
          event.id === updatedEvent.id ? updatedEvent : event
        )
        setEvents(updatedEvents)
        saveEventsToLocalStorage(updatedEvents) // حفظ الأحداث بعد التعديل
        toast.success("تم تعديل الحدث بنجاح!")
      }
    }
  
    // دالة التعامل مع سحب الأحداث (drag and drop)
    const handleEventDrop = (info) => {
      const updatedEvents = events.map((event) =>
        event.id === info.event.id
          ? { ...event, date: info.event.startStr.split("T")[0] } // تأكد من استخدام التاريخ الصحيح
          : event
      )
      setEvents(updatedEvents)
      saveEventsToLocalStorage(updatedEvents) // حفظ التغييرات في localStorage
      toast.info("تم نقل الحدث بنجاح!")
    }


  return (
  <div className="">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale="en"
        events={events}
        eventClick={handleEventClick}
        dateClick={handleDateClick}
        eventDrop={handleEventDrop} // تمكين السحب والإفلات
      />
      <ToastContainer position="top-right" />
    </div>
  )
}

export default BoxCalender