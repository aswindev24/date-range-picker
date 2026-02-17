import React, { useState } from 'react';

type RangeState =
    | { status: 'empty' }
    | { status: 'partial'; start: Date }
    | { status: 'complete'; start: Date; end: Date };

export const DateRangePicker: React.FC = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [range, setRange] = useState<RangeState>({ status: 'empty' });
    const [focusedDate, setFocusedDate] = useState(new Date());

    const daysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const days = [];
        // Previous month days
        for (let i = firstDay.getDay(); i > 0; i--) {
            days.push(new Date(year, month, -i + 1));
        }
        // Current month days
        for (let i = 1; i <= lastDay.getDate(); i++) {
            days.push(new Date(year, month, i));
        }
        // Next month days
        for (let i = 1; days.length < 42; i++) {
            days.push(new Date(year, month + 1, i));
        }
        return days;
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        e.preventDefault();
        const newDate = new Date(focusedDate);

        switch (e.key) {
            case 'ArrowLeft': newDate.setDate(newDate.getDate() - 1); break;
            case 'ArrowRight': newDate.setDate(newDate.getDate() + 1); break;
            case 'ArrowUp': newDate.setDate(newDate.getDate() - 7); break;
            case 'ArrowDown': newDate.setDate(newDate.getDate() + 7); break;
            case 'Enter':
                if (range.status === 'empty') {
                    setRange({ status: 'partial', start: focusedDate });
                } else if (range.status === 'partial') {
                    setRange({ status: 'complete', start: range.start, end: focusedDate });
                } else {
                    setRange({ status: 'partial', start: focusedDate });
                }
                return;
            default: return;
        }
        setFocusedDate(newDate);
    };

    return (
        <div className="p-4 max-w-md mx-auto">
            <div className="flex justify-between mb-4">
                <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                    className="px-3 py-1 bg-gray-100 rounded"
                >
                    ←
                </button>
                <h2 className="text-lg font-bold">
                    {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h2>
                <button
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                    className="px-3 py-1 bg-gray-100 rounded"
                >
                    →
                </button>
            </div>

            <div
                role="grid"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className="outline-none"
            >
                <div className="grid grid-cols-7 gap-1 text-center font-bold mb-2">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                        <div key={d}>{d}</div>
                    ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                    {daysInMonth(currentMonth).map((date, i) => {
                        const isSelected =
                            (range.status === 'partial' && date.toDateString() === range.start.toDateString()) ||
                            (range.status === 'complete' && (
                                date.toDateString() === range.start.toDateString() ||
                                date.toDateString() === range.end.toDateString()
                            ));

                        return (
                            <button
                                key={i}
                                onClick={() => {
                                    if (range.status === 'empty') {
                                        setRange({ status: 'partial', start: date });
                                    } else if (range.status === 'partial') {
                                        setRange({ status: 'complete', start: range.start, end: date });
                                    } else {
                                        setRange({ status: 'partial', start: date });
                                    }
                                }}
                                className={`
                  p-2 text-center rounded
                  ${date.getMonth() !== currentMonth.getMonth() ? 'text-gray-400' : ''}
                  ${isSelected ? 'bg-blue-500 text-white' : 'hover:bg-gray-100'}
                  ${date.toDateString() === focusedDate.toDateString() ? 'ring-2 ring-blue-300' : ''}
                `}
                            >
                                {date.getDate()}
                            </button>
                        );
                    })}
                </div>
            </div>

            {range.status !== 'empty' && (
                <div className="mt-4 p-3 bg-gray-50 rounded">
                    <div>Start: {range.start.toLocaleDateString()}</div>
                    {range.status === 'complete' && (
                        <div>End: {range.end.toLocaleDateString()}</div>
                    )}
                </div>
            )}
        </div>
    );
};