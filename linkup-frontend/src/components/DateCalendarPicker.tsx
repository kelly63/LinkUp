import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface DateCalendarPickerProps {
  selectedDates: Date[];
  onChange: (dates: Date[]) => void;
  label?: string;
}

function fmt(d: Date) {
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function toYMD(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function DateCalendarPicker({ selectedDates, onChange, label = 'Date' }: DateCalendarPickerProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const twoWeeksOut = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);
  const isFlexible = selectedDates.length === 0;

  const removeDate = (d: Date) => {
    const key = toYMD(d);
    onChange(selectedDates.filter((x) => toYMD(x) !== key));
  };

  const sorted = [...selectedDates].sort((a, b) => a.getTime() - b.getTime());

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        <button
          type="button"
          onClick={() => onChange([])}
          className={`text-xs px-3 py-1 rounded-full font-medium transition-colors touch-manipulation ${
            isFlexible
              ? 'bg-emerald-500 text-white'
              : 'bg-slate-100 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600'
          }`}
        >
          Flexible
        </button>
      </div>

      {isFlexible && (
        <p className="text-xs text-slate-400 mb-2">
          Any time — {fmt(today)} to {fmt(twoWeeksOut)}
        </p>
      )}

      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <DayPicker
          mode="multiple"
          selected={selectedDates}
          onSelect={(dates) => onChange(dates ?? [])}
          disabled={{ before: today }}
          fromDate={today}
          showOutsideDays={false}
          classNames={{
            months: 'flex flex-col',
            month: 'flex flex-col gap-2 p-3',
            caption: 'flex justify-center relative items-center',
            caption_label: 'text-sm font-semibold text-slate-800',
            nav: 'flex items-center gap-1',
            nav_button:
              'absolute p-1 rounded-lg hover:bg-slate-100 transition-colors disabled:opacity-30 touch-manipulation',
            nav_button_previous: 'left-0',
            nav_button_next: 'right-0',
            table: 'w-full border-collapse',
            head_row: 'flex',
            head_cell: 'flex-1 text-center text-xs font-medium text-slate-400 py-1',
            row: 'flex w-full mt-1',
            cell: 'flex-1 text-center',
            day: 'w-9 h-9 mx-auto rounded-full text-sm font-medium transition-all touch-manipulation flex items-center justify-center hover:bg-slate-100',
            day_selected: '!bg-emerald-500 !text-white hover:!bg-emerald-600',
            day_today: 'border-2 border-emerald-400 font-bold',
            day_disabled: 'text-slate-300 cursor-not-allowed',
            day_outside: 'text-slate-200',
          }}
          components={{
            IconLeft: () => <ChevronLeft className="w-4 h-4 text-slate-500" />,
            IconRight: () => <ChevronRight className="w-4 h-4 text-slate-500" />,
          }}
        />
      </div>

      {sorted.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {sorted.map((d) => (
            <span
              key={toYMD(d)}
              className="flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-2.5 py-1 rounded-full"
            >
              {fmt(d)}
              <button
                type="button"
                onClick={() => removeDate(d)}
                onTouchEnd={(e) => { e.preventDefault(); removeDate(d); }}
                className="ml-0.5 text-emerald-500 hover:text-emerald-700 font-bold leading-none touch-manipulation"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export { toYMD };
