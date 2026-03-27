'use client'

import { Code, Layers, Database, Wrench } from 'lucide-react'

const skillsData = {
  categories: [
    {
      title: 'Lenguajes de Programación',
      icon: 'Code',
      skills: ['Java', 'C', 'C++'],
    },
    {
      title: 'Frameworks y Tecnologías',
      icon: 'Layers',
      skills: ['Spring Boot', 'Spring Cloud', 'REST APIs', 'JPA/Hibernate', 'Swagger/OpenAPI 3.0'],
    },
    {
      title: 'Bases de Datos',
      icon: 'Database',
      skills: ['MySQL', 'Diseno de Bases de Datos Relacionales'],
    },
    {
      title: 'Herramientas de Desarrollo',
      icon: 'Wrench',
      skills: ['Git', 'Docker', 'IntelliJ IDEA', 'Postman', 'MySQL Workbench'],
    },
  ],
}

const iconMap = {
  Code,
  Layers,
  Database,
  Wrench,
}

export function SkillsSection() {
  return (
    <div className="space-y-8 md:space-y-10">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Habilidades Técnicas</h2>
        <div className="w-10 h-1 bg-accent rounded-full mb-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {skillsData.categories.map((category, index) => {
          const IconComponent = iconMap[category.icon as keyof typeof iconMap]
          return (
            <div
              key={index}
              className="p-5 md:p-6 bg-secondary rounded-xl md:rounded-2xl border border-border hover:border-accent transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <IconComponent className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                </div>
                <h3 className="text-base md:text-lg font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-background text-xs md:text-sm text-foreground rounded-lg border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
