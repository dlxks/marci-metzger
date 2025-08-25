import React, { useState, ReactNode } from "react";
import { Icon } from "@iconify/react";

interface AccordionItem {
  title: string | ReactNode;
  content: string | ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full mx-auto">
      {items.map((item, index) => (
        <div key={index} className="border-b border-gray-600">
          <button
            onClick={() => toggleItem(index)}
            className="w-full text-left py-3 flex justify-between items-center focus:outline-none"
          >
            {/* Preserve passed-in JSX for title */}
            <div>{item.title}</div>
            {/* Chevron rotates when open */}
            <Icon
              icon="mdi:chevron-down"
              className={`text-white h-5 w-5 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          <div
            className={`transition-all duration-300 overflow-hidden ${
              openIndex === index ? "max-h-96" : "max-h-0"
            }`}
          >
            <div className="pt-2">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
