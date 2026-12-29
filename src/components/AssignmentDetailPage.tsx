import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  FileText,
  Pencil,
  Trash2,
} from 'lucide-react';
import { AssignmentContent, PageRoute } from '../types/portfolio';
import { toEmbedPdfUrl } from '../utils/storage';
import { LessonArtwork } from './LessonArtwork';

interface AssignmentDetailPageProps {
  assignment: AssignmentContent;
  totalAssignments: number;
  onUpdate: (id: number, patch: Partial<AssignmentContent>) => void;
  onNavigate: (route: PageRoute) => void;
}

export function AssignmentDetailPage({
  assignment,
  totalAssignments,
  onUpdate,
  onNavigate,
}: AssignmentDetailPageProps) {
  const [isEditing, setIsEditing] = useState(false);

  const [showPdfForm, setShowPdfForm] = useState(false);
  const [pdfTitleInput, setPdfTitleInput] = useState('');
  const [pdfUrlInput, setPdfUrlInput] = useState('');
  const [pdfError, setPdfError] = useState('');

  const pdfFileInputRef = useRef<HTMLInputElement>(null);

  // Reset transient forms when switching assignments
  useEffect(() => {
    setIsEditing(false);
    setShowPdfForm(false);
    setPdfError('');
  }, [assignment.id]);

  const handlePdfFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setPdfError('Vui lòng chọn tệp định dạng PDF (.pdf).');
      return;
    }
    setPdfError('');
    if (assignment.pdf?.isBlobSession && assignment.pdf.url.startsWith('blob:')) {
      URL.revokeObjectURL(assignment.pdf.url);
    }
    const blobUrl = URL.createObjectURL(file);
    onUpdate(assignment.id, {
      pdf: {
        url: blobUrl,
        title: file.name.replace(/\.pdf$/i, ''),
        fileName: file.name,
        isBlobSession: true,
      },
    });
    setShowPdfForm(false);
    e.target.value = '';
  };

  const handleSavePdfUrl = () => {
    const embedUrl = toEmbedPdfUrl(pdfUrlInput);
    if (!embedUrl) {
      setPdfError('Đường dẫn PDF hoặc Google Drive không hợp lệ.');
      return;
    }
    setPdfError('');
    onUpdate(assignment.id, {
      pdf: {
        url: embedUrl,
        title: pdfTitleInput.trim() || `Báo cáo PDF - ${assignment.numberLabel}`,
        isBlobSession: false,
      },
    });
    setPdfTitleInput('');
    setPdfUrlInput('');
    setShowPdfForm(false);
  };

  const handleClearPdf = () => {
    if (assignment.pdf?.isBlobSession && assignment.pdf.url.startsWith('blob:')) {
      URL.revokeObjectURL(assignment.pdf.url);
    }
    onUpdate(assignment.id, { pdf: null });
  };

  const renderTextSection = (
    number: string,
    title: string,
    value: string,
    placeholder: string,
    guidance: string,
    onChange: (val: string) => void
  ) => (
    <section className="py-8 border-b border-[#EAF3F8]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
        <div className="md:col-span-4">
          <h2 className="font-display font-bold text-lg text-[#173B57] text-balance">
            {number}. {title}
          </h2>
        </div>
        <div className="md:col-span-8">
          {isEditing ? (
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder={placeholder}
              rows={5}
              className="w-full rounded-lg border border-[#D4E2EC] bg-white px-4 py-3 text-[15px] leading-relaxed text-[#333333] placeholder:text-[#7A8C9C] focus:border-[#173B57] focus:outline-none focus:ring-2 focus:ring-[#173B57]/15 resize-y"
            />
          ) : value.trim() ? (
            <p className="text-[15px] md:text-base leading-[1.75] text-[#333333] whitespace-pre-line">
              {value}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full text-left rounded-lg border border-dashed border-[#B7CCD9] bg-[#EAF3F8]/35 hover:bg-[#EAF3F8]/65 px-5 py-4 transition-colors cursor-pointer group"
            >
              <p className="text-[15px] leading-relaxed text-[#546575]">{guidance}</p>
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#173B57] group-hover:underline underline-offset-4">
                <Pencil className="w-3.5 h-3.5" />
                Nhấn để bổ sung nội dung
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );

  const prevId = assignment.id > 1 ? assignment.id - 1 : null;
  const nextId = assignment.id < totalAssignments ? assignment.id + 1 : null;

  return (
    <div className="bg-white">
      {/* Banner Header */}
      <section className="bg-[#EAF3F8] border-b border-[#D4E2EC]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Đường dẫn trang" className="flex items-center gap-2 text-xs text-[#546575] mb-6">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'projects' })}
              className="font-semibold text-[#173B57] hover:underline underline-offset-4 cursor-pointer"
            >
              Dự án
            </button>
            <span aria-hidden="true">/</span>
            <span>{assignment.numberLabel}</span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <h1 className="font-display font-extrabold text-2xl md:text-4xl text-[#173B57] leading-tight tracking-tight text-balance">
                {assignment.numberLabel}: {assignment.title}
              </h1>
              <p className="text-base md:text-lg text-[#333333] leading-relaxed">
                {assignment.topic}
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#D4E2EC] bg-white shadow-xs">
                <LessonArtwork
                  assignmentId={assignment.id}
                  src={assignment.imageSrc}
                  alt={assignment.imageAlt}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Toolbar */}
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-6 pb-2 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAF3F8] no-print">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'projects' })}
          className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#173B57] hover:underline underline-offset-4 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại Dự án
        </button>

        {isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-md bg-[#173B57] text-white hover:bg-[#102B40] transition-colors cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            Hoàn tất chỉnh sửa
          </button>
        )}
      </div>

      {/* Main 5 Required Sections */}
      <main className="max-w-6xl mx-auto px-5 md:px-8 py-4">
        {renderTextSection(
          '1',
          'Mục tiêu bài tập',
          assignment.objective,
          'Ghi các mục tiêu cụ thể mà bài tập yêu cầu đạt được...',
          'Vị trí bổ sung mục tiêu bài tập: kiến thức cần nắm, yêu cầu đầu ra và tiêu chí hoàn thành của bài.',
          (val) => onUpdate(assignment.id, { objective: val })
        )}

        {renderTextSection(
          '2',
          'Quá trình thực hiện',
          assignment.process,
          'Mô tả các bước bạn đã thực hiện, công cụ đã dùng, khó khăn gặp phải và cách xử lý...',
          'Vị trí bổ sung quá trình thực hiện: trình bày theo từng bước cụ thể, công cụ đã sử dụng và cách bạn hoàn thành bài tập.',
          (val) => onUpdate(assignment.id, { process: val })
        )}

        {renderTextSection(
          '3',
          'Kết quả đạt được',
          assignment.outcome,
          'Trình bày kết quả thực tế đạt được sau khi hoàn thành bài tập...',
          'Vị trí bổ sung kết quả đạt được: tóm tắt sản phẩm đã tạo ra, nhận xét tự đánh giá hoặc phản hồi từ giảng viên (nếu có).',
          (val) => onUpdate(assignment.id, { outcome: val })
        )}

        {/* Section 4: Sản phẩm minh chứng (PDF only) */}
        <section className="py-10 border-b border-[#EAF3F8]">
          <div className="space-y-6">
            <h2 className="font-display font-bold text-lg md:text-xl text-[#173B57]">
              4. Sản phẩm minh chứng
            </h2>
            <input
              ref={pdfFileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={handlePdfFileUpload}
              className="hidden"
            />

            {showPdfForm && (
              <div className="bg-[#EAF3F8] rounded-lg p-4 space-y-3 border border-[#D4E2EC] no-print">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={pdfTitleInput}
                    onChange={(e) => setPdfTitleInput(e.target.value)}
                    placeholder="Tên báo cáo (ví dụ: Báo cáo Bài tập 1)"
                    className="rounded-md border border-[#D4E2EC] bg-white px-3 py-2 text-sm text-[#333333] focus:border-[#173B57] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={pdfUrlInput}
                    onChange={(e) => setPdfUrlInput(e.target.value)}
                    placeholder="Dán link PDF hoặc link chia sẻ Google Drive..."
                    className="rounded-md border border-[#D4E2EC] bg-white px-3 py-2 text-sm text-[#333333] focus:border-[#173B57] focus:outline-none"
                  />
                </div>
                <p className="text-xs text-[#546575]">
                  Hệ thống tự động chuyển liên kết chia sẻ Google Drive (<code>/view</code>) sang chế độ nhúng xem trước (<code>/preview</code>).
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSavePdfUrl}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#173B57] hover:bg-[#102B40] rounded-md cursor-pointer"
                  >
                    Hiển thị báo cáo PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowPdfForm(false);
                      setPdfError('');
                    }}
                    className="px-4 py-2 text-xs font-semibold text-[#546575] hover:bg-white rounded-md cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            )}

            {pdfError && <p className="text-xs font-semibold text-[#B91C1C]">{pdfError}</p>}

            {!assignment.pdf ? (
              <div className="rounded-lg border border-dashed border-[#B7CCD9] bg-[#EAF3F8]/35 px-6 py-12 text-center space-y-2.5">
                <FileText className="w-8 h-8 stroke-[1.5] text-[#173B57]/60 mx-auto" />
                <p className="text-sm font-semibold text-[#173B57]">
                  Khu vực hiển thị tài liệu PDF
                </p>
                <p className="text-xs text-[#546575] max-w-md mx-auto">
                  <button
                    type="button"
                    onClick={() => pdfFileInputRef.current?.click()}
                    className="font-semibold text-[#173B57] hover:underline underline-offset-4 cursor-pointer"
                  >
                    Chọn tệp PDF từ máy tính
                  </button>{' '}
                  hoặc{' '}
                  <button
                    type="button"
                    onClick={() => setShowPdfForm((prev) => !prev)}
                    className="font-semibold text-[#173B57] hover:underline underline-offset-4 cursor-pointer"
                  >
                    nhúng liên kết Google Drive
                  </button>
                  .
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-[#D4E2EC] overflow-hidden bg-white">
                <div className="bg-[#EAF3F8] px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4E2EC]">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-[#173B57] shrink-0" />
                    <span className="font-semibold text-sm text-[#173B57] truncate">
                      {assignment.pdf.title}
                    </span>
                    {assignment.pdf.isBlobSession && (
                      <span className="text-xs text-[#546575] whitespace-nowrap">
                        · Xem trước tạm thời trong phiên này
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0 no-print">
                    <a
                      href={assignment.pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#173B57] bg-white border border-[#D4E2EC] hover:bg-[#DCEAF2]/50 rounded-md"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Mở rộng
                    </a>
                    <button
                      type="button"
                      onClick={handleClearPdf}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#546575] hover:text-[#B91C1C] hover:bg-white rounded-md cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Gỡ bỏ
                    </button>
                  </div>
                </div>
                {assignment.pdf.isBlobSession && (
                  <div className="px-4 py-2.5 bg-[#FFFBEB] border-b border-[#FDE68A] text-xs text-[#92400E] leading-relaxed">
                    <strong>Lưu ý:</strong> Tệp PDF chọn từ máy tính chỉ xem tạm thời trên trình duyệt này và <strong>sẽ không hiển thị khi tải lại trang hoặc xuất web</strong>. Để người khác xem được, hãy dùng <strong>liên kết Google Drive</strong> (bật quyền xem cho bất kỳ ai có đường liên kết) hoặc gửi tệp PDF trực tiếp vào khung chat để mình gắn cố định vào website.
                  </div>
                )}
                <div className="w-full h-[520px] bg-[#F5F8FA]">
                  {assignment.pdf.isBlobSession ? (
                    <object
                      data={assignment.pdf.url}
                      type="application/pdf"
                      className="w-full h-full"
                    >
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                        <FileText className="w-10 h-10 stroke-[1.5] text-[#173B57]/60" />
                        <p className="text-sm font-semibold text-[#173B57]">
                          Trình duyệt không hỗ trợ xem trực tiếp tệp PDF tạm thời trong khung nhúng.
                        </p>
                        <a
                          href={assignment.pdf.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#173B57] hover:bg-[#102B40] rounded-md"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Mở tệp PDF ở thẻ mới
                        </a>
                      </div>
                    </object>
                  ) : (
                    <iframe
                      title={assignment.pdf.title}
                      src={assignment.pdf.url}
                      allow="autoplay"
                      className="w-full h-full border-0"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {renderTextSection(
          '5',
          'Bài học rút ra',
          assignment.lessonsLearned,
          'Chia sẻ những điều bạn học được, điểm cần cải thiện hoặc ứng dụng cho các môn học khác...',
          'Vị trí bổ sung bài học rút ra: kỹ năng tâm đắc nhất, điểm cần cải thiện và cách vận dụng kiến thức vào thực tế học tập.',
          (val) => onUpdate(assignment.id, { lessonsLearned: val })
        )}

        {/* Bottom Navigation Bar */}
        <div className="py-10 flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
          <div className="w-full sm:w-auto flex justify-start">
            {prevId ? (
              <button
                type="button"
                onClick={() => onNavigate({ view: 'assignment', id: prevId })}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#173B57] border border-[#D4E2EC] hover:bg-[#EAF3F8] rounded-md transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Bài {prevId}
              </button>
            ) : (
              <span className="hidden sm:block w-24" />
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ view: 'projects' })}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-display font-bold tracking-wide text-white bg-[#173B57] hover:bg-[#102B40] rounded-md transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            QUAY LẠI DỰ ÁN
          </button>

          <div className="w-full sm:w-auto flex justify-end">
            {nextId ? (
              <button
                type="button"
                onClick={() => onNavigate({ view: 'assignment', id: nextId })}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#173B57] border border-[#D4E2EC] hover:bg-[#EAF3F8] rounded-md transition-colors cursor-pointer"
              >
                Bài {nextId}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <span className="hidden sm:block w-24" />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
