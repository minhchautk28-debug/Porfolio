import { useState } from 'react';
import { ArrowRight, Check, Pencil } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/defaultPortfolio';
import { IntroContent, PageRoute, PortfolioData } from '../types/portfolio';

interface IntroPageProps {
  profile: PortfolioData['profile'];
  intro: IntroContent;
  onUpdateIntro: (patch: Partial<IntroContent>) => void;
  onNavigate: (route: PageRoute) => void;
}

export function IntroPage({ profile, intro, onUpdateIntro, onNavigate }: IntroPageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [heroError, setHeroError] = useState(false);

  const renderEditableSlot = (
    value: string,
    placeholder: string,
    emptyGuidance: string,
    onChange: (val: string) => void,
    rows = 4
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
          className="w-full text-left rounded-lg border border-dashed border-[#B7CCD9] bg-white/70 hover:bg-white hover:border-[#173B57]/50 px-5 py-4 transition-colors cursor-pointer group"
        >
          <p className="text-[15px] leading-relaxed text-[#546575]">{emptyGuidance}</p>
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
      {/* Hero Cover Section */}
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
        {/* Measured scrim ensuring >= 4.5:1 contrast for centered hero text across all viewports */}
        <div
          className="absolute inset-0 bg-[#0B1E30]/60"
          aria-hidden="true"
        />

        <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-16 lg:py-20 flex justify-center text-center">
          <div className="max-w-4xl space-y-5 flex flex-col items-center">
            <p className="text-sm md:text-[15px] font-semibold text-[#EAF3F8] tracking-wide">
              Học phần: {profile.courseName}
            </p>

            <h1 className="font-display font-extrabold text-[clamp(1.85rem,4.2vw,3.35rem)] leading-[1.2] tracking-[0.02em] text-white text-balance">
              <span className="block sm:whitespace-nowrap">HÀNH TRÌNH PHÁT TRIỂN</span>
              <span className="block mt-1.5">KỸ NĂNG SỐ</span>
            </h1>
          </div>
        </div>
      </section>

      {isEditing && (
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-6 flex justify-end no-print">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#173B57] text-white hover:bg-[#102B40] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            Hoàn tất chỉnh sửa
          </button>
        </div>
      )}

      {/* Section 01: Giới thiệu bản thân */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <div className="max-w-3xl space-y-5">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[#173B57] text-balance">
            Giới thiệu bản thân
          </h2>

          {renderEditableSlot(
            intro.aboutMe,
            'Ví dụ: Xin chào, mình là Nguyễn Ngọc Minh Châu, sinh viên năm nhất tại Trường Đại học Ngoại ngữ - ĐHQGHN. Mình quan tâm đến...',
            'Vị trí dành cho bạn giới thiệu ngắn gọn về bản thân (ngành học, sở thích, định hướng cá nhân và mức độ tiếp cận công nghệ số trước khi tham gia môn học).',
            (val) => onUpdateIntro({ aboutMe: val }),
            6
          )}
        </div>
      </section>

      {/* Section 02: Mục tiêu học tập (Ice blue band) */}
      <section className="bg-[#EAF3F8] border-y border-[#D4E2EC]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20 space-y-8">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[#173B57] text-balance max-w-2xl">
            Mục tiêu học tập
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-[#D4E2EC] p-6 space-y-3">
              <h3 className="font-display font-bold text-base text-[#173B57]">
                Kiến thức nền tảng
              </h3>
              {renderEditableSlot(
                intro.learningGoalKnowledge,
                'Ghi các mục tiêu kiến thức bạn muốn nắm vững trong môn học...',
                'Vị trí bổ sung mục tiêu về kiến thức công nghệ số, thông tin học thuật và nguyên lý hoạt động của AI.',
                (val) => onUpdateIntro({ learningGoalKnowledge: val }),
                4
              )}
            </div>

            <div className="bg-white rounded-xl border border-[#D4E2EC] p-6 space-y-3">
              <h3 className="font-display font-bold text-base text-[#173B57]">
                Kỹ năng thực hành
              </h3>
              {renderEditableSlot(
                intro.learningGoalSkills,
                'Ghi các kỹ năng số và kỹ năng ứng dụng AI bạn hướng tới...',
                'Vị trí bổ sung mục tiêu về viết prompt, làm việc nhóm trực tuyến và sáng tạo nội dung số.',
                (val) => onUpdateIntro({ learningGoalSkills: val }),
                4
              )}
            </div>

            <div className="bg-white rounded-xl border border-[#D4E2EC] p-6 space-y-3">
              <h3 className="font-display font-bold text-base text-[#173B57]">
                Thái độ & Trách nhiệm số
              </h3>
              {renderEditableSlot(
                intro.learningGoalAttitude,
                'Ghi nhận thức về an toàn thông tin và liêm chính học thuật...',
                'Vị trí bổ sung mục tiêu về tư duy phản biện, kiểm chứng nguồn và sử dụng AI có trách nhiệm.',
                (val) => onUpdateIntro({ learningGoalAttitude: val }),
                4
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Mục đích xây dựng Portfolio */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <div className="max-w-3xl space-y-6">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-[#173B57] text-balance">
            Mục đích xây dựng Portfolio
          </h2>

          {renderEditableSlot(
            intro.portfolioPurpose,
            'Nêu lý do bạn xây dựng Portfolio này (tổng hợp 6 bài tập thực hành, theo dõi tiến bộ cá nhân, chia sẻ sản phẩm học tập...)',
            'Vị trí bổ sung mục đích thực hiện Portfolio: lưu trữ minh chứng học tập có hệ thống, tự đánh giá sự tiến bộ qua 6 bài tập và đáp ứng yêu cầu bài tập cuối kỳ.',
            (val) => onUpdateIntro({ portfolioPurpose: val }),
            5
          )}

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'projects' })}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-display font-bold text-white bg-[#173B57] hover:bg-[#102B40] rounded-md transition-colors cursor-pointer"
            >
              KHÁM PHÁ DỰ ÁN
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'summary' })}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#173B57] border border-[#D4E2EC] hover:bg-[#EAF3F8] rounded-md transition-colors cursor-pointer"
            >
              Xem trang Tổng kết
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
