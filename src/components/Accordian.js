import React from "react";
import AccordianContent from "./AccordianContent";

const Accordian = ({ data, showItems, setind }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setind()}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-slate-50 transition-colors"
      >
        <span className="font-bold text-lg text-slate-900">
          {data.title} ({data.itemCards.length})
        </span>
        <span
          className={`text-slate-500 text-sm font-semibold transform transition-transform duration-200 ${
            showItems ? "rotate-180" : ""
          }`}
        >
          &#9660;
        </span>
      </button>

      {showItems && (
        <div className="border-t border-slate-100 divide-y divide-slate-100">
          <AccordianContent data={data?.itemCards} />
        </div>
      )}
    </div>
  );
};

export default Accordian;
