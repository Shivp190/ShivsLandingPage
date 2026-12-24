export function SkillTags({ skills }: { skills: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <li
          key={skill}
          className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
        >
          {skill}
        </li>
      ))}
    </ul>
  )
}
