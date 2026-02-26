"use client";

import { useState } from "react";

export default function Home() {
  const [date, setDate] = useState("");
  const [day, setDay] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [project, setProject] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  // Replace this with the actual URL from Google Apps Script deployment
  const SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbw0PB6fUGaK_XwfrNn_1GpNDAgCPUCcCflTXn1mUFEltiy0VVxA96PCHza0b_r1gaQQ/exec";

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);

    if (selectedDate) {
      const dateObj = new Date(selectedDate);
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      setDay(days[dateObj.getDay()]);
    } else {
      setDay("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          apiKey: "1703", // Secret password sent to Apps Script
          date,
          day,
          taskDescription,
          project
        }),
      });

      // Since we are using no-cors, the response will be opaque. We assume success if it didn't throw.
      setStatus({ type: "success", message: "Task beautifully added to your garden! 🪴" });

      // Clear form except date and day maybe
      setTaskDescription("");
      setProject("");
    } catch (error) {
      console.error(error);
      setStatus({ type: "error", message: "Oops! Failed to submit. Check your webhook URL. 🍂" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAEFDE] flex flex-col items-center justify-center p-4 antialiased selection:bg-[#D4A373] selection:text-white relative overflow-hidden font-sans">

      {/* Earthy Floating Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-[10%] w-64 h-64 bg-[#E9EDC9] rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-20 right-[10%] w-72 h-72 bg-[#CCD5AE] rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{ animationDuration: '5s' }} />
        <div className="absolute -bottom-8 left-[20%] w-80 h-80 bg-[#FEFAE0] rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{ animationDuration: '6s' }} />
        <div className="absolute bottom-10 right-[20%] w-60 h-60 bg-[#FAEDCD] rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{ animationDuration: '4.5s' }} />
      </div>

      <div className="w-full max-w-xl bg-white/70 backdrop-blur-2xl border-[3px] border-[#FAEDCD] rounded-[2.5rem] p-8 sm:p-12 shadow-[0_8px_30px_rgb(212,163,115,0.2)] relative z-10 hover:shadow-[0_8px_40px_rgb(212,163,115,0.3)] transition-shadow duration-500">

        <div className="mb-10 text-center group cursor-default">
          <div className="inline-flex items-center justify-center p-4 bg-gradient-to-tr from-[#FAEDCD] to-[#D4A373] rounded-full mb-4 shadow-sm group-hover:rotate-[360deg] transition-all duration-700">
            <span className="text-4xl drop-shadow-sm" role="img" aria-label="sunflower">🌻</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#5C4033] tracking-tight">
            Daily Log <span className="text-[#D4A373] inline-block group-hover:-translate-y-2 transition-transform duration-300">🦋</span>
          </h1>
          <p className="text-sm text-[#8B5A2B] mt-2 font-medium">Let your progress bloom today!</p>
        </div>

        {status.message && (
          <div className={`mb-6 p-4 rounded-2xl border flex items-start space-x-3 transition-all animate-bounce ${status.type === 'success' ? 'bg-[#E9EDC9]/80 border-[#CCD5AE] text-[#556B2F]' : 'bg-[#F2D2BD]/80 border-[#E2725B] text-[#8B0000]'}`}>
            <div className="mt-0.5 text-xl">
              {status.type === 'success' ? '�' : '🥀'}
            </div>
            <p className="text-sm font-semibold mt-0.5">{status.message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2 group">
              <label className="text-xs font-bold uppercase tracking-wider text-[#A0522D] ml-1 group-focus-within:text-[#8B4513] transition-colors">Date 📅</label>
              <input
                type="date"
                required
                value={date}
                onChange={handleDateChange}
                className="w-full bg-[#FEFAE0]/80 border-2 border-[#FAEDCD] focus:border-[#D4A373] focus:ring-4 focus:ring-[#FAEDCD] rounded-2xl px-5 py-3.5 text-[#5C4033] font-medium outline-none transition-all placeholder:text-[#CD853F] shadow-sm hover:border-[#D4A373]"
              />
            </div>

            <div className="space-y-2 group">
              <label className="text-xs font-bold uppercase tracking-wider text-[#A0522D] ml-1 group-focus-within:text-[#8B4513] transition-colors">Day ☀️</label>
              <input
                type="text"
                required
                value={day}
                onChange={(e) => setDay(e.target.value)}
                placeholder="e.g. Monday"
                className="w-full bg-[#FEFAE0]/80 border-2 border-[#FAEDCD] focus:border-[#D4A373] focus:ring-4 focus:ring-[#FAEDCD] rounded-2xl px-5 py-3.5 text-[#5C4033] font-medium outline-none transition-all placeholder:text-[#CD853F] shadow-sm hover:border-[#D4A373]"
              />
            </div>
          </div>

          <div className="space-y-2 group">
            <label className="text-xs font-bold uppercase tracking-wider text-[#A0522D] ml-1 group-focus-within:text-[#8B4513] transition-colors">Project Name �</label>
            <input
              type="text"
              required
              value={project}
              onChange={(e) => setProject(e.target.value)}
              placeholder="What beautiful thing are you building?"
              className="w-full bg-[#FEFAE0]/80 border-2 border-[#FAEDCD] focus:border-[#D4A373] focus:ring-4 focus:ring-[#FAEDCD] rounded-2xl px-5 py-3.5 text-[#5C4033] font-medium outline-none transition-all placeholder:text-[#CD853F] shadow-sm hover:border-[#D4A373]"
            />
          </div>

          <div className="space-y-2 group">
            <label className="text-xs font-bold uppercase tracking-wider text-[#A0522D] ml-1 group-focus-within:text-[#8B4513] transition-colors">Task Description 📝</label>
            <textarea
              required
              rows={4}
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              placeholder="Describe how you nurtured your goals today..."
              className="w-full bg-[#FEFAE0]/80 border-2 border-[#FAEDCD] focus:border-[#D4A373] focus:ring-4 focus:ring-[#FAEDCD] rounded-2xl px-5 py-3.5 text-[#5C4033] font-medium outline-none transition-all placeholder:text-[#CD853F] resize-none shadow-sm hover:border-[#D4A373]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#D4A373] to-[#BC8F8F] hover:from-[#CD853F] hover:to-[#A0522D] text-white font-bold rounded-2xl px-4 py-4 mt-6 transition-all focus:ring-4 focus:ring-[#FAEDCD] focus:outline-none flex justify-center items-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-lg"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin -ml-1 mr-2 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Planting... 🌱
              </span>
            ) : "Save Task Entry 🌼"}
          </button>
        </form>
      </div>
    </div>
  );
}
