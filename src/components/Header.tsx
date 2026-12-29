import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AssignmentContent, PageRoute } from '../types/portfolio';

interface HeaderProps {
  route: PageRoute;
  assignments: AssignmentContent[];
  onNavigate: (route: PageRoute) => void;
}

export function Header({ route, assignments, onNavigate }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (next: PageRoute) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(next);
  };

  const isIntro = route.view === 'intro';
  const isProjectsSection = route.view === 'projects' || route.view === 'assignment';
  const isSummary = route.view === 'summary';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D4E2EC]">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick({ view: 'intro' })}
          className="font-display font-bold text-lg tracking-tight text-[#173B57] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
        >
          Portfolio
        </button>

        {/* Zone 2: Clean single-line navigation links with dropdown for 6 sub-pages */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-8 text-[15px] font-semibold">
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'intro' })}
            className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              isIntro ? 'text-[#173B57]' : 'text-[#546575] hover:text-[#173B57]'
            }`}
          >
            Giới thiệu
            {isIntro && (
              <span className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-[#173B57]" />
            )}
          </button>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleNavClick({ view: 'projects' })}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isProjectsSection ? 'text-[#173B57]' : 'text-[#546575] hover:text-[#173B57]'
                }`}
              >
                Dự án
                {isProjectsSection && (
                  <span className="absolute left-0 right-[-20px] -bottom-[19px] h-[2px] bg-[#173B57]" />
                )}
              </button>
              <button
                type="button"
                aria-label="Mở danh sách 6 bài tập"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`p-1 cursor-pointer transition-colors ${
                  isProjectsSection ? 'text-[#173B57]' : 'text-[#546575] hover:text-[#173B57]'
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-80 z-50"
              >
                <div className="bg-white border border-[#D4E2EC] shadow-lg rounded-lg py-2">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleNavClick({ view: 'projects' })}
                    className={`w-full text-left px-4 py-2.5 text-sm font-semibold border-b border-[#EAF3F8] transition-colors cursor-pointer ${
                      route.view === 'projects'
                        ? 'bg-[#EAF3F8] text-[#173B57]'
                        : 'text-[#173B57] hover:bg-[#EAF3F8]/70'
                    }`}
                  >
                    Tổng quan 6 dự án
                  </button>
                  <div className="py-1">
                    {assignments.map((item) => {
                      const active = route.view === 'assignment' && route.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="menuitem"
                          onClick={() => handleNavClick({ view: 'assignment', id: item.id })}
                          className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer block ${
                            active
                              ? 'bg-[#EAF3F8] text-[#173B57]'
                              : 'text-[#333333] hover:bg-[#EAF3F8]/60 hover:text-[#173B57]'
                          }`}
                        >
                          <div className="text-sm font-semibold leading-snug">
                            {item.numberLabel}: {item.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick({ view: 'summary' })}
            className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              isSummary ? 'text-[#173B57]' : 'text-[#546575] hover:text-[#173B57]'
            }`}
          >
            Tổng kết
            {isSummary && (
              <span className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-[#173B57]" />
            )}
          </button>
        </nav>

        {/* Zone 3: Single primary action button (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick({ view: 'projects' })}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-[13px] font-display font-bold tracking-wide text-white bg-[#173B57] hover:bg-[#102B40] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Khám phá dự án
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#173B57] hover:bg-[#EAF3F8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#D4E2EC] bg-white max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Điều hướng di động" className="px-5 py-4 space-y-1">
            <button
              type="button"
              onClick={() => handleNavClick({ view: 'intro' })}
              className={`w-full text-left px-3 py-3 rounded-md text-[15px] font-semibold cursor-pointer ${
                isIntro ? 'bg-[#EAF3F8] text-[#173B57]' : 'text-[#333333]'
              }`}
            >
              Giới thiệu
            </button>

            <div className="py-1">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleNavClick({ view: 'projects' })}
                  className={`flex-1 text-left px-3 py-3 rounded-md text-[15px] font-semibold cursor-pointer ${
                    route.view === 'projects' ? 'bg-[#EAF3F8] text-[#173B57]' : 'text-[#333333]'
                  }`}
                >
                  Dự án (6 bài tập)
                </button>
                <button
                  type="button"
                  aria-label="Ẩn hiện danh sách bài tập"
                  onClick={() => setMobileProjectsOpen((prev) => !prev)}
                  className="p-3 text-[#173B57] cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileProjectsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {mobileProjectsOpen && (
                <div className="pl-4 mt-1 space-y-1 border-l border-[#D4E2EC] ml-3">
                  {assignments.map((item) => {
                    const active = route.view === 'assignment' && route.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavClick({ view: 'assignment', id: item.id })}
                        className={`w-full text-left px-3 py-2.5 rounded-md text-sm cursor-pointer ${
                          active
                            ? 'bg-[#EAF3F8] text-[#173B57] font-semibold'
                            : 'text-[#546575] hover:text-[#173B57]'
                        }`}
                      >
                        {item.numberLabel}: {item.title}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick({ view: 'summary' })}
              className={`w-full text-left px-3 py-3 rounded-md text-[15px] font-semibold cursor-pointer ${
                isSummary ? 'bg-[#EAF3F8] text-[#173B57]' : 'text-[#333333]'
              }`}
            >
              Tổng kết
            </button>

            <div className="pt-3 mt-2 border-t border-[#EAF3F8]">
              <button
                type="button"
                onClick={() => handleNavClick({ view: 'projects' })}
                className="w-full px-4 py-3 text-sm font-display font-bold text-white bg-[#173B57] rounded-md cursor-pointer"
              >
                Khám phá dự án
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
