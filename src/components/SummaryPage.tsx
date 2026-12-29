import { useState } from 'react';
import { ArrowRight, Check, Pencil } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/defaultPortfolio';
import { PageRoute, PortfolioData, SummaryContent } from '../types/portfolio';

interface SummaryPageProps {
  data: PortfolioData;
  onUpdateSummary: (patch: Partial<SummaryContent>) => void;
  onToggleSkill: (assignmentId: number) => void;
  onUpdateSkillReflection: (assignmentId: number, reflection: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export function SummaryPage({
  data,
  onUpdateSummary,
  onNavigate,
}: SummaryPageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [heroError, setHeroError] = useState(false);
  const { summary, profile } = data;

  const renderEditableSlot = (
    value: string,
    placeholder: string,
    guidance: string,
    onChange: (val: string) => void,
    rows = 5
  ) => {
    if (isEditing) {
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          className="w-full rounded-lg border border-[#D4E2EC] bg-white px-4 py-3 text-[15px] leading-relaxed text-[#333333] placeholder:text-[#7A8C9C] focus:border-[#173B57] focus:outline-none focus:ring-2 focus:ring-[#173B57]/15 resize-y"
        />
      );
    }

    if (!value.trim()) {
      return (
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="w-full text-left rounded-lg border border-dashed border-[#B7CCD9] bg-white/75 hover:bg-white hover:border-[#173B57]/50 px-5 py-4 transition-colors cursor-pointer group"
        >
          <p className="text-[15px] leading-relaxed text-[#546575]">{guidance}</p>
          <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B57] group-hover:underline underline-offset-4">
            <Pencil className="w-3.5 h-3.5" />
            Nhấn để bổ sung nội dung
          </span>
        </button>
      );
    }

    return (
      <p className="text-[15px] md:text-base leading-[1.75] text-[#333333] whitespace-pre-line">
        {value}
      </p>
    );
  };

  return (
    <div className="bg-white">
      {/* Header Band matching IntroPage and ProjectsPage hero cover */}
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
              Học phần: {profile.courseName}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(1.85rem,4.2vw,3.35rem)] leading-[1.2] tracking-[0.02em] text-white text-balance">
              TỔNG KẾT HÀNH TRÌNH HỌC TẬP
            </h1>
          </div>
        </div>
      </section>

      {/* Summary Intro Strip */}
      <section className="bg-white border-b border-[#EAF3F8]">
        <div className="max-w-4xl mx-auto px-5 md:px-8 py-8 text-center">
          <p className="text-[15px] md:text-base leading-[1.75] text-[#333333]">
            Nhìn lại những kiến thức, kỹ năng đạt được, trải nghiệm thực tế và định hướng phát triển cá nhân sau 6 bài tập thực hành.
          </p>
        </div>
      </section>

      {isEditing && (
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-6 flex justify-end no-print">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#173B57] text-white hover:bg-[#102B40]"
          >
            <Check className="w-3.5 h-3.5" />
            Hoàn tất chỉnh sửa
          </button>
        </div>
      )}

      {/* Part 1: Những kiến thức và kỹ năng đạt được */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20 space-y-8">
        <h2 className="font-display font-bold text-2xl md:text-3xl text-[#173B57] text-balance max-w-2xl">
          Những kiến thức và kỹ năng đạt được
        </h2>

        {renderEditableSlot(
          summary.skillsOverview,
          'Tổng hợp ngắn gọn những kiến thức và kỹ năng nổi bật bạn đã nắm vững sau môn học...',
          'Vị trí bổ sung đoạn tổng hợp chung về kiến thức nền tảng công nghệ số và năng lực ứng dụng AI bạn đã tích lũy được.',
          (val) => onUpdateSummary({ skillsOverview: val }),
          4
        )}

      </section>

      {/* Part 2: Trải nghiệm và thách thức trong quá trình học tập */}
      <section className="bg-[#EAF3F8] border-y border-[#D4E2EC]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20 space-y-8">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[#173B57] text-balance max-w-2xl">
            Trải nghiệm và thách thức trong quá trình học tập
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border border-[#D4E2EC] p-6 md:p-8 space-y-4">
              <h3 className="font-display font-bold text-lg text-[#173B57]">
                Trải nghiệm đáng nhớ
              </h3>
              {renderEditableSlot(
                summary.experiences,
                'Chia sẻ hoạt động, bài tập nhóm hoặc khoảnh khắc học tập bạn thấy thú vị và ý nghĩa nhất...',
                'Vị trí bổ sung những trải nghiệm thực tế trong quá trình học môn Công nghệ số và AI (ví dụ: thực hành viết prompt, làm việc nhóm trực tuyến, thiết kế sản phẩm số...).',
                (val) => onUpdateSummary({ experiences: val }),
                6
              )}
            </div>

            <div className="bg-white rounded-xl border border-[#D4E2EC] p-6 md:p-8 space-y-4">
              <h3 className="font-display font-bold text-lg text-[#173B57]">
                Thách thức và cách vượt qua
              </h3>
              {renderEditableSlot(
                summary.challenges,
                'Ghi lại những khó khăn bạn gặp phải và giải pháp bạn đã áp dụng để khắc phục...',
                'Vị trí bổ sung các thách thức thực tế (ví dụ: kiểm chứng thông tin do AI tạo ra, sắp xếp thời gian, làm quen công cụ mới) và cách bạn giải quyết.',
                (val) => onUpdateSummary({ challenges: val }),
                6
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Part 3: Định hướng phát triển bản thân */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20 space-y-8">
        <h2 className="font-display font-bold text-2xl md:text-3xl text-[#173B57] text-balance max-w-2xl">
          Định hướng phát triển bản thân
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-[#173B57]">
              Mục tiêu ngắn hạn
            </h3>
            {renderEditableSlot(
              summary.shortTermGoals,
              'Ghi kế hoạch vận dụng kỹ năng số và AI vào các học phần tiếp theo...',
              'Vị trí bổ sung mục tiêu ngắn hạn trong học kỳ tới (quản lý tài liệu học tập, hỗ trợ nghiên cứu ngoại ngữ, duy trì liêm chính học thuật...).',
              (val) => onUpdateSummary({ shortTermGoals: val }),
              5
            )}
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-[#173B57]">
              Định hướng dài hạn
            </h3>
            {renderEditableSlot(
              summary.longTermGoals,
              'Ghi định hướng phát triển năng lực số trong học tập và nghề nghiệp tương lai...',
              'Vị trí bổ sung định hướng dài hạn: phát triển tư duy số bền vững, kết hợp chuyên môn ngoại ngữ với công nghệ và AI có trách nhiệm.',
              (val) => onUpdateSummary({ longTermGoals: val }),
              5
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-[#EAF3F8] flex flex-wrap items-center gap-4 no-print">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'projects' })}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-display font-bold text-white bg-[#173B57] hover:bg-[#102B40] rounded-md transition-colors cursor-pointer"
          >
            Xem lại 6 dự án
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'intro' })}
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#173B57] border border-[#D4E2EC] hover:bg-[#EAF3F8] rounded-md transition-colors cursor-pointer"
          >
            Về trang Giới thiệu
          </button>
        </div>
      </section>
    </div>
  );
}
