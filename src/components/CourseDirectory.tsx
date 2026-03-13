'use client';

import { useState, useMemo } from 'react';
import { Course, courses } from '@/lib/courses';
import { CourseCard } from './CourseCard';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

export function CourseDirectory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            course.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;
      const matchesLevel = levelFilter === 'all' || course.level === levelFilter;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchTerm, categoryFilter, levelFilter]);

  return (
    <div className="space-y-10 w-full max-w-full">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-6 md:p-8 rounded-[2rem] shadow-xl border border-primary/5 w-full">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/40" />
          <Input
            placeholder="Search masterclasses..."
            className="pl-12 h-14 bg-slate-50 border-primary/5 rounded-2xl font-bold placeholder:text-muted-foreground/50 w-full focus:bg-white transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-2 md:flex gap-4 w-full md:w-auto">
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[180px] h-14 bg-slate-50 border-primary/5 rounded-2xl font-black uppercase text-[10px] tracking-widest">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-primary/5">
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Diagnostics">Diagnostics</SelectItem>
              <SelectItem value="Clinical Care">Clinical Care</SelectItem>
              <SelectItem value="Technology">Technology</SelectItem>
              <SelectItem value="Business">Business</SelectItem>
            </SelectContent>
          </Select>

          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger className="w-full md:w-[180px] h-14 bg-slate-50 border-primary/5 rounded-2xl font-black uppercase text-[10px] tracking-widest">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-primary/5">
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="flex flex-col gap-8 w-full">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-[3rem] border border-dashed border-primary/10 w-full">
          <Search className="h-16 w-16 text-primary/10 mx-auto mb-6" />
          <h3 className="text-2xl font-black text-primary uppercase tracking-tighter">No results found</h3>
          <p className="text-muted-foreground font-medium mt-2">Try adjusting your filters to find the right module.</p>
        </div>
      )}
    </div>
  );
}
