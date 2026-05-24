interface ProcessStepProps {
  step: number
  title: string
  description: string
  isLast?: boolean
}

export function ProcessStep({ step, title, description, isLast = false }: ProcessStepProps) {
  return (
    <div className="relative flex gap-6">
      {/* Timeline */}
      <div className="flex flex-col items-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-white font-bold font-heading text-sm">
          {step}
        </div>
        {!isLast && (
          <div className="h-full w-0.5 bg-gradient-to-b from-[#BC1824] to-[#FFA628]/30 mt-2" />
        )}
      </div>
      
      {/* Content */}
      <div className={`pb-8 ${isLast ? "" : ""}`}>
        <h3 className="text-lg font-semibold text-foreground font-heading">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
