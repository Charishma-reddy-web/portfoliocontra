import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCaseStudy } from './ProjectCaseStudy';

export function CaseStudiesSection() {
  const { data } = usePortfolio();
  const { caseStudies } = data;

  return (
    <div id="case-studies">
      {caseStudies.projects.map((project, idx) => {
        const nextProj = caseStudies.projects[idx + 1];
        return (
          <ProjectCaseStudy
            key={project.id}
            project={project}
            index={idx}
            nextSlug={nextProj?.slug}
            nextLabel={nextProj ? `${nextProj.number} ${nextProj.name}` : undefined}
          />
        );
      })}
    </div>
  );
}
