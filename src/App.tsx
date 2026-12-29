import { useEffect, useState } from 'react';
import {
  AssignmentContent,
  IntroContent,
  PageRoute,
  PortfolioData,
  SummaryContent,
} from './types/portfolio';
import { loadPortfolioData, savePortfolioData } from './utils/storage';
import { Header } from './components/Header';
import { IntroPage } from './components/IntroPage';
import { ProjectsPage } from './components/ProjectsPage';
import { AssignmentDetailPage } from './components/AssignmentDetailPage';
import { SummaryPage } from './components/SummaryPage';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [route, setRoute] = useState<PageRoute>({ view: 'intro' });
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    const result = savePortfolioData(data);
    if (!result.ok && result.error) {
      setStorageWarning(result.error);
    } else {
      setStorageWarning(null);
    }
  }, [data]);

  const handleNavigate = (next: PageRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateIntro = (patch: Partial<IntroContent>) => {
    setData((prev) => ({
      ...prev,
      intro: { ...prev.intro, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleUpdateAssignment = (id: number, patch: Partial<AssignmentContent>) => {
    setData((prev) => ({
      ...prev,
      assignments: prev.assignments.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleUpdateSummary = (patch: Partial<SummaryContent>) => {
    setData((prev) => ({
      ...prev,
      summary: { ...prev.summary, ...patch },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleToggleSkill = (assignmentId: number) => {
    setData((prev) => ({
      ...prev,
      summary: {
        ...prev.summary,
        skillItems: prev.summary.skillItems.map((item) =>
          item.assignmentId === assignmentId
            ? { ...item, completed: !item.completed }
            : item
        ),
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleUpdateSkillReflection = (assignmentId: number, reflection: string) => {
    setData((prev) => ({
      ...prev,
      summary: {
        ...prev.summary,
        skillItems: prev.summary.skillItems.map((item) =>
          item.assignmentId === assignmentId ? { ...item, reflection } : item
        ),
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const currentAssignment =
    route.view === 'assignment'
      ? data.assignments.find((item) => item.id === route.id) ?? data.assignments[0]
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333]">
      <Header route={route} assignments={data.assignments} onNavigate={handleNavigate} />

      {storageWarning && (
        <div
          role="alert"
          className="bg-[#FEF2F2] border-b border-[#FECACA] text-[#991B1B] px-5 py-2.5 text-xs font-semibold text-center"
        >
          {storageWarning}
        </div>
      )}

      <div className="flex-1">
        {route.view === 'intro' && (
          <IntroPage
            profile={data.profile}
            intro={data.intro}
            onUpdateIntro={handleUpdateIntro}
            onNavigate={handleNavigate}
          />
        )}

        {route.view === 'projects' && (
          <ProjectsPage
            assignments={data.assignments}
            courseName={data.profile.courseName}
            onNavigate={handleNavigate}
          />
        )}

        {route.view === 'assignment' && currentAssignment && (
          <AssignmentDetailPage
            assignment={currentAssignment}
            totalAssignments={data.assignments.length}
            onUpdate={handleUpdateAssignment}
            onNavigate={handleNavigate}
          />
        )}

        {route.view === 'summary' && (
          <SummaryPage
            data={data}
            onUpdateSummary={handleUpdateSummary}
            onToggleSkill={handleToggleSkill}
            onUpdateSkillReflection={handleUpdateSkillReflection}
            onNavigate={handleNavigate}
          />
        )}
      </div>
    </div>
  );
}
