import { ExternalLink, Server, ShoppingBag, Laptop, Stethoscope } from 'lucide-react'
import { portfolioData } from '@/lib/portfolio-data'

const projectIcons: Record<string, React.ElementType> = {
  'Sistema de Microservicios - Electrodomesticos': Server,
  'API REST - Gestion de Bazar': ShoppingBag,
  'Gestion de Prestamos de Notebooks': Laptop,
  'API REST - Clinica Veterinaria': Stethoscope,
}

interface PortfolioSectionProps {
  data?: typeof portfolioData
}

export function PortfolioSection({ data = portfolioData }: PortfolioSectionProps) {
  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Proyectos</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {data.projects.map((project, index) => {
          const IconComponent = projectIcons[project.title] || Server
          return (
            <div
              key={index}
              className="group flex flex-col p-5 md:p-6 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <IconComponent className="w-6 h-6 md:w-7 md:h-7 text-accent" />
              </div>

              {/* Title and Description */}
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2">
                {project.title}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>

              {/* Tech Stack - Only 3-4 main skills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 bg-background text-xs text-muted-foreground rounded border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-lg text-xs md:text-sm font-medium hover:opacity-90 transition-opacity w-fit"
                >
                  <ExternalLink className="w-4 h-4" />
                  Ver Codigo
                </a>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
