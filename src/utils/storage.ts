import { AssignmentContent, PortfolioData } from '../types/portfolio';
import { createDefaultPortfolio } from '../data/defaultPortfolio';

const STORAGE_KEY = 'minh_chau_digital_portfolio_v1';

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultPortfolio();
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const defaults = createDefaultPortfolio();

    const b1SyncFlag = 'minh_chau_sync_b1_lesson_20261227';
    const shouldSyncB1Lesson = !window.localStorage.getItem(b1SyncFlag);
    if (shouldSyncB1Lesson) {
      window.localStorage.setItem(b1SyncFlag, '1');
    }

    const b1PdfSyncFlag = 'minh_chau_sync_b1_pdf_20261228';
    const shouldSyncB1Pdf = !window.localStorage.getItem(b1PdfSyncFlag);
    if (shouldSyncB1Pdf) {
      window.localStorage.setItem(b1PdfSyncFlag, '1');
    }

    const b2PdfSyncFlag = 'minh_chau_sync_b2_pdf_20261229';
    const shouldSyncB2Pdf = !window.localStorage.getItem(b2PdfSyncFlag);
    if (shouldSyncB2Pdf) {
      window.localStorage.setItem(b2PdfSyncFlag, '1');
    }

    const b3PdfSyncFlag = 'minh_chau_sync_b3_pdf_20261229';
    const shouldSyncB3Pdf = !window.localStorage.getItem(b3PdfSyncFlag);
    if (shouldSyncB3Pdf) {
      window.localStorage.setItem(b3PdfSyncFlag, '1');
    }

    const b4PdfSyncFlag = 'minh_chau_sync_b4_pdf_20261229';
    const shouldSyncB4Pdf = !window.localStorage.getItem(b4PdfSyncFlag);
    if (shouldSyncB4Pdf) {
      window.localStorage.setItem(b4PdfSyncFlag, '1');
    }

    const b5PdfSyncFlag = 'minh_chau_sync_b5_pdf_20261229';
    const shouldSyncB5Pdf = !window.localStorage.getItem(b5PdfSyncFlag);
    if (shouldSyncB5Pdf) {
      window.localStorage.setItem(b5PdfSyncFlag, '1');
    }

    const b6PdfSyncFlag = 'minh_chau_sync_b6_pdf_20261229';
    const shouldSyncB6Pdf = !window.localStorage.getItem(b6PdfSyncFlag);
    if (shouldSyncB6Pdf) {
      window.localStorage.setItem(b6PdfSyncFlag, '1');
    }

    const aboutSyncFlag = 'minh_chau_sync_about_20261229';
    const shouldSyncAbout = !window.localStorage.getItem(aboutSyncFlag);
    if (shouldSyncAbout) {
      window.localStorage.setItem(aboutSyncFlag, '1');
    }

    const introGoalsSyncFlag = 'minh_chau_sync_intro_goals_20261229';
    const shouldSyncIntroGoals = !window.localStorage.getItem(introGoalsSyncFlag);
    if (shouldSyncIntroGoals) {
      window.localStorage.setItem(introGoalsSyncFlag, '1');
    }

    const b1TextSyncFlag = 'minh_chau_sync_b1_text_20261229';
    const shouldSyncB1Text = !window.localStorage.getItem(b1TextSyncFlag);
    if (shouldSyncB1Text) {
      window.localStorage.setItem(b1TextSyncFlag, '1');
    }

    const b2TextSyncFlag = 'minh_chau_sync_b2_text_20261229';
    const shouldSyncB2Text = !window.localStorage.getItem(b2TextSyncFlag);
    if (shouldSyncB2Text) {
      window.localStorage.setItem(b2TextSyncFlag, '1');
    }

    const b3TextSyncFlag = 'minh_chau_sync_b3_text_20261229';
    const shouldSyncB3Text = !window.localStorage.getItem(b3TextSyncFlag);
    if (shouldSyncB3Text) {
      window.localStorage.setItem(b3TextSyncFlag, '1');
    }

    const b4TextSyncFlag = 'minh_chau_sync_b4_text_20261229';
    const shouldSyncB4Text = !window.localStorage.getItem(b4TextSyncFlag);
    if (shouldSyncB4Text) {
      window.localStorage.setItem(b4TextSyncFlag, '1');
    }

    const b5TextSyncFlag = 'minh_chau_sync_b5_text_20261229';
    const shouldSyncB5Text = !window.localStorage.getItem(b5TextSyncFlag);
    if (shouldSyncB5Text) {
      window.localStorage.setItem(b5TextSyncFlag, '1');
    }

    const b6TextSyncFlag = 'minh_chau_sync_b6_text_20261229';
    const shouldSyncB6Text = !window.localStorage.getItem(b6TextSyncFlag);
    if (shouldSyncB6Text) {
      window.localStorage.setItem(b6TextSyncFlag, '1');
    }

    const summarySyncFlag = 'minh_chau_sync_summary_20261229';
    const shouldSyncSummary = !window.localStorage.getItem(summarySyncFlag);
    if (shouldSyncSummary) {
      window.localStorage.setItem(summarySyncFlag, '1');
    }

    const mergedAssignments = defaults.assignments.map((def) => {
      const saved = parsed.assignments?.find((item) => item.id === def.id);
      if (!saved) return def;
      const savedPdf =
        saved.pdf && !saved.pdf.isBlobSession && saved.pdf.url ? saved.pdf : null;
      const resolvedPdf =
        (def.id === 1 && shouldSyncB1Pdf) ||
        (def.id === 2 && shouldSyncB2Pdf) ||
        (def.id === 3 && shouldSyncB3Pdf) ||
        (def.id === 4 && shouldSyncB4Pdf) ||
        (def.id === 5 && shouldSyncB5Pdf) ||
        (def.id === 6 && shouldSyncB6Pdf)
          ? def.pdf
          : savedPdf ?? def.pdf;
      const syncThisText =
        (def.id === 1 && shouldSyncB1Text) ||
        (def.id === 2 && shouldSyncB2Text) ||
        (def.id === 3 && shouldSyncB3Text) ||
        (def.id === 4 && shouldSyncB4Text) ||
        (def.id === 5 && shouldSyncB5Text) ||
        (def.id === 6 && shouldSyncB6Text);
      const resolvedLessons =
        syncThisText || (def.id === 1 && shouldSyncB1Lesson)
          ? def.lessonsLearned
          : saved.lessonsLearned?.trim()
            ? saved.lessonsLearned
            : def.lessonsLearned;
      return {
        ...def,
        objective: syncThisText
          ? def.objective
          : saved.objective?.trim()
            ? saved.objective
            : def.objective,
        process: syncThisText
          ? def.process
          : saved.process?.trim()
            ? saved.process
            : def.process,
        outcome: syncThisText
          ? def.outcome
          : saved.outcome?.trim()
            ? saved.outcome
            : def.outcome,
        lessonsLearned: resolvedLessons,
        images: Array.isArray(saved.images) ? saved.images : [],
        pdf: resolvedPdf,
        links: Array.isArray(saved.links) ? saved.links : [],
      };
    });

    const mergedSkills = defaults.summary.skillItems.map((def) => {
      const saved = parsed.summary?.skillItems?.find(
        (item) => item.assignmentId === def.assignmentId
      );
      if (!saved) return def;
      return {
        ...def,
        completed: Boolean(saved.completed),
        reflection: saved.reflection ?? '',
      };
    });

    return {
      profile: defaults.profile,
      intro: {
        portraitSrc: parsed.intro?.portraitSrc ?? '',
        portraitCaption: parsed.intro?.portraitCaption ?? '',
        aboutMe: shouldSyncAbout
          ? defaults.intro.aboutMe
          : parsed.intro?.aboutMe?.trim()
            ? parsed.intro.aboutMe
            : defaults.intro.aboutMe,
        learningGoalKnowledge: shouldSyncIntroGoals
          ? defaults.intro.learningGoalKnowledge
          : parsed.intro?.learningGoalKnowledge?.trim()
            ? parsed.intro.learningGoalKnowledge
            : defaults.intro.learningGoalKnowledge,
        learningGoalSkills: shouldSyncIntroGoals
          ? defaults.intro.learningGoalSkills
          : parsed.intro?.learningGoalSkills?.trim()
            ? parsed.intro.learningGoalSkills
            : defaults.intro.learningGoalSkills,
        learningGoalAttitude: shouldSyncIntroGoals
          ? defaults.intro.learningGoalAttitude
          : parsed.intro?.learningGoalAttitude?.trim()
            ? parsed.intro.learningGoalAttitude
            : defaults.intro.learningGoalAttitude,
        portfolioPurpose: shouldSyncIntroGoals
          ? defaults.intro.portfolioPurpose
          : parsed.intro?.portfolioPurpose?.trim()
            ? parsed.intro.portfolioPurpose
            : defaults.intro.portfolioPurpose,
      },
      assignments: mergedAssignments,
      summary: {
        skillsOverview: shouldSyncSummary
          ? defaults.summary.skillsOverview
          : parsed.summary?.skillsOverview?.trim()
            ? parsed.summary.skillsOverview
            : defaults.summary.skillsOverview,
        skillItems: mergedSkills,
        experiences: shouldSyncSummary
          ? defaults.summary.experiences
          : parsed.summary?.experiences?.trim()
            ? parsed.summary.experiences
            : defaults.summary.experiences,
        challenges: shouldSyncSummary
          ? defaults.summary.challenges
          : parsed.summary?.challenges?.trim()
            ? parsed.summary.challenges
            : defaults.summary.challenges,
        shortTermGoals: shouldSyncSummary
          ? defaults.summary.shortTermGoals
          : parsed.summary?.shortTermGoals?.trim()
            ? parsed.summary.shortTermGoals
            : defaults.summary.shortTermGoals,
        longTermGoals: shouldSyncSummary
          ? defaults.summary.longTermGoals
          : parsed.summary?.longTermGoals?.trim()
            ? parsed.summary.longTermGoals
            : defaults.summary.longTermGoals,
      },
      updatedAt: parsed.updatedAt ?? null,
    };
  } catch {
    return createDefaultPortfolio();
  }
}

export function savePortfolioData(data: PortfolioData): { ok: boolean; error?: string } {
  try {
    const cleanData: PortfolioData = {
      ...data,
      assignments: data.assignments.map((a) => ({
        ...a,
        pdf: a.pdf?.isBlobSession ? null : a.pdf,
      })),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanData));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        'Dung lượng lưu trữ trình duyệt đã đầy. Hãy dùng đường dẫn hình ảnh (URL) hoặc ảnh có dung lượng nhỏ hơn.',
    };
  }
}

export function clearPortfolioStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function isAssignmentFilled(assignment: AssignmentContent): boolean {
  return Boolean(
    assignment.objective.trim() ||
      assignment.process.trim() ||
      assignment.outcome.trim() ||
      assignment.lessonsLearned.trim() ||
      assignment.images.length > 0 ||
      assignment.pdf !== null ||
      assignment.links.length > 0
  );
}

export function getAssignmentEvidenceCount(assignment: AssignmentContent): number {
  return assignment.images.length + (assignment.pdf ? 1 : 0) + assignment.links.length;
}

export function getPortfolioStats(data: PortfolioData) {
  const filledAssignments = data.assignments.filter(isAssignmentFilled).length;
  const totalImages = data.assignments.reduce((sum, a) => sum + a.images.length, 0);
  const totalPdfs = data.assignments.reduce((sum, a) => sum + (a.pdf ? 1 : 0), 0);
  const totalLinks = data.assignments.reduce((sum, a) => sum + a.links.length, 0);
  const checkedSkills = data.summary.skillItems.filter((s) => s.completed).length;

  return {
    filledAssignments,
    totalAssignments: data.assignments.length,
    totalImages,
    totalPdfs,
    totalLinks,
    checkedSkills,
  };
}

/**
 * Normalizes a URL for safe external navigation (rejects javascript: etc.)
 */
export function normalizeSafeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('blob:')) return trimmed;
  if (trimmed.startsWith('data:image/')) return trimmed;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Converts common Google Drive sharing links to embeddable PDF preview URLs.
 */
export function toEmbedPdfUrl(raw: string): string | null {
  const safe = normalizeSafeUrl(raw);
  if (!safe) return null;
  if (safe.startsWith('blob:')) return safe;

  const driveMatch = safe.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (driveMatch && driveMatch[1]) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  }

  const driveOpenMatch = safe.match(/drive\.google\.com\/open\?id=([^&#]+)/i);
  if (driveOpenMatch && driveOpenMatch[1]) {
    return `https://drive.google.com/file/d/${driveOpenMatch[1]}/preview`;
  }

  return safe;
}
