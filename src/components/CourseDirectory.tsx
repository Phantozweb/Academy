'use client';

import { useState, useMemo } from 'react';
import { Course, courses } from '@/lib/courses';
import { CourseCard } from './CourseCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export function CourseDirectory() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            course.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
  }, [searchTerm]);

  return (
    <div className="space-y-10 w-full max-w-full">
      <div className="bg-white p-4 md:p-6 rounded-[2rem] shadow-xl border border-primary/5 w-full flex justify-center">
        <div className="relative w-full max-w-2xl">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/40" />
          <Input
            placeholder="Search masterclasses by title or clinical topic..."
            className="pl-14 h-14 bg-slate-50 border-primary/5 rounded-2xl font-bold placeholder:text-muted-foreground/50 w-full focus:bg-white transition-all text-base shadow-inner"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-[3rem] border border-dashed border-primary/10 w-full">
          <Search className="h-16 w-16 text-primary/10 mx-auto mb-6" />
          <h3 className="text-2xl font-black text-primary uppercase tracking-tighter">No results found</h3>
          <p className="text-muted-foreground font-medium mt-2">Try searching for a different clinical topic or masterclass title.</p>
        </div>
      )}
    </div>
  );
}
