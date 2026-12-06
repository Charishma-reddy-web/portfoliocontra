import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { portfolioData as defaultData } from '../data/portfolio';
import { BrandProjectCaseStudy, PortfolioConfig } from '../types/portfolio';

const STORAGE_KEY = 'brand_portfolio_5cases_v5';

interface PortfolioContextValue {
  data: PortfolioConfig;
  updateIdentity: (patch: Partial<PortfolioConfig['identity']>) => void;
  updateProject: (id: string, patch: Partial<BrandProjectCaseStudy>) => void;
  resetAll: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadInitialData(): PortfolioConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    const parsed = JSON.parse(raw) as Partial<PortfolioConfig>;
    return {
      ...defaultData,
      ...parsed,
      identity: {
        ...defaultData.identity,
        ...(parsed.identity ?? {}),
        displayName: 'Charishma Reddy',
        studioMark: 'CHARISHMA REDDY',
      },
      caseStudies: {
        ...defaultData.caseStudies,
        ...(parsed.caseStudies ?? {}),
        projects: defaultData.caseStudies.projects.map((proj) => {
          const saved = parsed.caseStudies?.projects?.find((p) => p.id === proj.id);
          if (!saved) return proj;
          return {
            ...proj,
            ...saved,
            boardImageUrl: saved.boardImageUrl?.startsWith('blob:')
              ? proj.boardImageUrl
              : saved.boardImageUrl || proj.boardImageUrl,
          };
        }),
      },
    };
  } catch {
    return defaultData;
  }
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioConfig>(loadInitialData);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [data]);

  const updateIdentity = (patch: Partial<PortfolioConfig['identity']>) => {
    setData((prev) => ({
      ...prev,
      identity: { ...prev.identity, ...patch },
    }));
  };

  const updateProject = (id: string, patch: Partial<BrandProjectCaseStudy>) => {
    setData((prev) => ({
      ...prev,
      caseStudies: {
        ...prev.caseStudies,
        projects: prev.caseStudies.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      },
    }));
  };

  const resetAll = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setData(defaultData);
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateIdentity,
        updateProject,
        resetAll,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
