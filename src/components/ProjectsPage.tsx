import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/defaultPortfolio';
import { AssignmentContent, PageRoute } from '../types/portfolio';
import { LessonArtwork } from './LessonArtwork';

interface ProjectsPageProps {
  assignments: AssignmentContent[];
  courseName: string;
  onNavigate: (route: PageRoute) => void;
}

export function ProjectsPage({ assignments, courseName, onNavigate }: ProjectsPageProps) {
  const [heroError, setHeroError] = useState(false);

  return (
    <div className="bg-white min-h-[75vh]">
      {/* Page Header Band matching IntroPage hero cover */}
      <section className="relative bg-[#173B57] text-white overflow-hidden">
        {!heroError && (
          <img
            src={HERO_IMAGE_PATH}
            alt="Minh họa bìa công nghệ số và trí tuệ nhân tạo"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div
          className="absolute inset-0 bg-[#0B1E30]/60"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-16 lg:py-20 flex justify-center text-center">
          <div className="flex flex-col items-center text-center space-y-5 max-w-4xl">
            <p className="text-sm md:text-[15px] font-semibold text-[#EAF3F8] tracking-wide">
              Học phần: {courseName}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(1.85rem,4.2vw,3.35rem)] leading-[1.2] tracking-[0.02em] text-white text-balance">
              DỰ ÁN HỌC TẬP
            </h1>
          </div>
        </div>
      </section>

      {/* Projects Intro Strip */}
      <section className="bg-white border-b border-[#EAF3F8]">
        <div className="max-w-4xl mx-auto px-5 md:px-8 py-8 text-center">
          <p className="text-[15px] md:text-base leading-[1.75] text-[#333333]">
            Trang Dự án tổng hợp sáu bài tập đã thực hiện trong môn Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo. Mỗi bài tập thể hiện quá trình vận dụng kiến thức, rèn luyện kỹ năng và phát triển năng lực số thông qua các hoạt động thực hành.
          </p>
        </div>
      </section>

      {/* 3x2 Assignment Grid */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {assignments.map((item) => (
                <article
                  key={item.id}
                  className="group bg-white rounded-xl border border-[#D4E2EC] overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate({ view: 'assignment', id: item.id })}
                    className="block w-full aspect-[4/3] bg-[#EAF3F8] overflow-hidden cursor-pointer focus-visible:outline-offset-[-2px]"
                    aria-label={`Mở chi tiết ${item.numberLabel}: ${item.title}`}
                  >
                    <LessonArtwork
                      assignmentId={item.id}
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="p-6 md:p-7 flex flex-col flex-1 gap-4">
                    <div className="space-y-2 flex-1">
                      <h2 className="font-display font-bold text-lg md:text-xl leading-snug text-[#173B57] text-balance">
                        {item.numberLabel}: {item.title}
                      </h2>

                      <p className="text-[15px] leading-relaxed text-[#333333]">
                        {item.topic}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EAF3F8] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onNavigate({ view: 'assignment', id: item.id })}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-display font-bold tracking-wide text-white bg-[#173B57] hover:bg-[#102B40] rounded-md transition-colors cursor-pointer"
                      >
                        XEM CHI TIẾT
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
          ))}
          </div>
      </section>
    </div>
  );
}
