'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Filter, Search } from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
}

interface DataFiltersProps {
  searchValue: string;
  searchPlaceholder?: string;
  selectValue: string;
  selectPlaceholder?: string;
  selectOptions: FilterOption[];
  onSearchChange: (value: string) => void;
  onSelectChange: (value: string) => void;
  title?: string;
}

export function DataFilters({
  searchValue,
  searchPlaceholder = 'Buscar...',
  selectValue,
  selectPlaceholder = 'Filtrar...',
  selectOptions,
  onSearchChange,
  onSelectChange,
  title = 'Filtros',
}: DataFiltersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={searchPlaceholder}
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          <Select value={selectValue} onValueChange={onSelectChange}>
            <SelectTrigger className="w-full md:w-60">
              <SelectValue placeholder={selectPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {selectOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
