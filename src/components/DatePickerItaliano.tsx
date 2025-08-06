import React from 'react';
import DatePicker, { registerLocale } from 'react-datepicker';
import { it } from 'date-fns/locale';
import { Calendar } from 'lucide-react';

registerLocale('it', it);

interface DatePickerItalianoProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  placeholderText?: string;
  maxDate?: Date;
  className?: string;
}

const DatePickerItaliano: React.FC<DatePickerItalianoProps> = ({
  selected,
  onChange,
  placeholderText = "Seleziona una data",
  maxDate = new Date(),
  className = ""
}) => {
  return (
    <div className={`relative ${className}`}>
      <DatePicker
        selected={selected}
        onChange={onChange}
        locale="it"
        dateFormat="dd/MM/yyyy"
        placeholderText={placeholderText}
        maxDate={maxDate}
        showPopperArrow={false}
        className="w-full p-3 rounded-xl border-2 border-white/30 bg-white/10 backdrop-blur-sm text-gray-800 placeholder-gray-500 focus:border-coral focus:outline-none transition-colors pl-12"
        popperClassName="react-datepicker-popper"
        calendarClassName="react-datepicker-custom"
      />
      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
    </div>
  );
};

export default DatePickerItaliano;