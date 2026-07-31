import React, { useState } from "react";
import { EBOOKS_CATALOG } from "../data/companyData";
import { EbookItem } from "../types";
import { BookOpen, Star, Eye, Download, CheckCircle, X } from "lucide-react";

export const PublishingStore: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<EbookItem | null>(null);

  return (
    <section id="publishing" className="py-20 bg-white text-slate-800 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-violet-100 text-violet-900 border border-violet-300">
            <BookOpen className="w-3.5 h-3.5 text-violet-700" />
            <span>EDUCATIONAL DIGITAL PUBLISHING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            E-Books & Interactive Learning Modules
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            Published by T Mukherjee Creation to support Indian students, professionals, and job seekers with comprehensive digital learning materials.
          </p>
        </div>

        {/* E-Books Grid */}
        <div className="mt-14 grid md:grid-cols-3 gap-8">
          {EBOOKS_CATALOG.map((book) => (
            <div
              key={book.id}
              className="bg-slate-50 rounded-3xl border border-slate-200 p-6 flex flex-col justify-between hover:border-emerald-400 transition-all shadow-sm hover:shadow-md group"
            >
              <div>
                {/* Book Cover Gradient Graphic - Sober Green & Violet Themes */}
                <div className={`w-full h-48 rounded-2xl bg-gradient-to-br ${
                  book.id === 'eb1' ? 'from-emerald-700 via-teal-700 to-violet-800' :
                  book.id === 'eb2' ? 'from-violet-700 via-purple-700 to-indigo-800' :
                  'from-teal-700 via-emerald-800 to-purple-800'
                } p-6 flex flex-col justify-between text-white shadow-md relative overflow-hidden group-hover:scale-[1.02] transition-transform`}>
                  <div className="flex items-center justify-between text-[11px] font-bold opacity-95">
                    <span className="bg-slate-900/60 px-2.5 py-1 rounded-md border border-white/20 backdrop-blur-sm uppercase tracking-wider">
                      {book.category}
                    </span>
                    <span className="flex items-center gap-1 bg-amber-400 text-slate-950 px-2 py-0.5 rounded-md font-black">
                      <Star className="w-3 h-3 fill-slate-950" /> {book.rating}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-black leading-snug drop-shadow-sm">{book.title}</h4>
                    <p className="text-[11px] text-emerald-100 mt-1 opacity-90">{book.subtitle}</p>
                  </div>
                </div>

                {/* Author & Specs */}
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span>Author: <strong className="text-slate-800">{book.author}</strong></span>
                  <span>{book.pages} Pages</span>
                </div>

                <p className="mt-3 text-xs text-slate-600 line-clamp-3 leading-relaxed font-normal">
                  {book.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-slate-200 flex items-center gap-3">
                <button
                  onClick={() => setSelectedBook(book)}
                  className="flex-1 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl border border-slate-300 flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <Eye className="w-3.5 h-3.5 text-violet-700" /> Preview Sample
                </button>
                <button
                  onClick={() => {
                    alert(`Sample PDF for "${book.title}" downloaded.`);
                  }}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl transition-all flex items-center gap-1 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" /> PDF
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Book Preview Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 text-slate-800 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">{selectedBook.title}</h3>
                <p className="text-xs text-violet-700 font-bold mt-0.5">{selectedBook.subtitle}</p>
              </div>
              <button
                onClick={() => setSelectedBook(null)}
                className="p-1.5 text-slate-500 hover:text-slate-900 bg-slate-100 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4">
              <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 text-xs space-y-2">
                <span className="text-emerald-900 font-bold uppercase tracking-wider block">Excerpt Sample Preview:</span>
                <p className="text-slate-700 italic leading-relaxed font-medium">
                  "{selectedBook.previewExcerpt}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block font-medium">Publication Format:</span>
                  <span className="font-bold text-slate-900">{selectedBook.format}</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block font-medium">Publisher:</span>
                  <span className="font-bold text-slate-900">T Mukherjee Creation</span>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-slate-200">
              <span className="text-xs text-emerald-800 flex items-center gap-1 font-bold">
                <CheckCircle className="w-4 h-4 text-emerald-600" /> Registered Publisher
              </span>
              <button
                onClick={() => setSelectedBook(null)}
                className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
