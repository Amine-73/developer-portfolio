const education = [
  {
    degree: "Professional Bachelor's Degree, Full Stack Developer",
    school: "ENSI",
    period: "2025 - 2026 (in progress)",
  },
  {
    degree: "BTS (two-year higher diploma), Computer Application Development",
    school: null,
    period: "2021 - 2023",
  },
  {
    degree: "Baccalaureate in Mechanical Sciences and Technologies",
    school: "Ibn Al Haïtam Technical High School",
    period: "2020 - 2021",
  },
];

export default function Education() {
  return (
    <section id="education" className="px-8 py-24">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm text-gray-400 mb-3">05 — Education</p>

        <h2 className="text-4xl font-bold mb-12">
          Education
        </h2>

        <div className="space-y-8">
          {education.map((item) => (
            <div
              key={item.degree}
              className="border-l border-blue-500/50 pl-6"
            >
              <p className="text-sm text-gray-500 mb-2">
                {item.period}
              </p>

              <h3 className="text-xl font-semibold">
                {item.degree}
              </h3>

              {item.school && (
                <p className="text-gray-300">
                  {item.school}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
