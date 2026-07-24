'use client';

import { useState } from 'react';

interface SalesFilterProps {
  onFilterChange: (days: number) => void;
}

export function SalesFilter({ onFilterChange }: SalesFilterProps) {
  const [activeFilter, setActiveFilter] = useState('dia');

  const filters = [
    { label: 'Hoy', value: 'dia', days: 1 },
    { label: 'Últimos 3 días', value: 'tres', days: 3 },
    { label: 'Esta semana', value: 'semana', days: 7 }
  ];

  const handleFilter = (filter: typeof filters[0]) => {
    setActiveFilter(filter.value);
    onFilterChange(filter.days);
  };

  return (
    <div className="flex gap-3 mb-4">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => handleFilter(filter)}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            activeFilter === filter.value
              ? 'bg-orange-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}