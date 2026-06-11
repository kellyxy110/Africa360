import type { Metadata } from "next";
import { Download, BookOpen, GraduationCap, Code, Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Resource Center",
  description:
    "Free educational resources — PDFs, study guides, and textbooks for African students and learners.",
};

const RESOURCE_CATEGORIES = [
  {
    id: "secondary",
    icon: GraduationCap,
    title: "Secondary School",
    color: "#16A34A",
    resources: [
      { title: "Mathematics Study Guide (WAEC)", subject: "Mathematics", type: "PDF" },
      { title: "Physics Comprehensive Notes", subject: "Physics", type: "PDF" },
      { title: "Chemistry Past Questions & Answers", subject: "Chemistry", type: "PDF" },
      { title: "English Literature Guide", subject: "English", type: "PDF" },
    ],
  },
  {
    id: "university",
    icon: BookOpen,
    title: "University",
    color: "#2563EB",
    resources: [
      { title: "Introduction to Engineering Principles", subject: "Engineering", type: "PDF" },
      { title: "Fundamentals of Nigerian Law", subject: "Law", type: "PDF" },
      { title: "Principles of Economics for Africa", subject: "Economics", type: "PDF" },
      { title: "Foundations of Medicine", subject: "Medicine", type: "PDF" },
    ],
  },
  {
    id: "history",
    icon: Landmark,
    title: "African History",
    color: "#F59E0B",
    resources: [
      { title: "The Complete History of the Mali Empire", subject: "History", type: "PDF" },
      { title: "African Freedom Fighters: A Reference Guide", subject: "History", type: "PDF" },
      { title: "Pan-Africanism: Origins and Evolution", subject: "History", type: "PDF" },
      { title: "Colonialism in Africa: A Critical Analysis", subject: "History", type: "PDF" },
    ],
  },
  {
    id: "tech",
    icon: Code,
    title: "Technology",
    color: "#9333EA",
    resources: [
      { title: "Python for Beginners (African Edition)", subject: "Programming", type: "PDF" },
      { title: "Introduction to Artificial Intelligence", subject: "AI", type: "PDF" },
      { title: "Digital Marketing for African Businesses", subject: "Marketing", type: "PDF" },
      { title: "Cybersecurity Essentials", subject: "Cybersecurity", type: "PDF" },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900 mb-3">
          Resource Center
        </h1>
        <p className="text-lg text-slate-600 font-[family-name:var(--font-inter)] max-w-2xl">
          Free educational PDFs and study guides for African students, researchers, and
          lifelong learners. No login required.
        </p>
        <div className="mt-4 h-1 w-20 rounded-full bg-amber-400" />
      </div>

      {/* Categories */}
      <div className="space-y-10">
        {RESOURCE_CATEGORIES.map((cat) => (
          <section key={cat.id}>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="p-2 rounded-lg"
                style={{ backgroundColor: cat.color + "20" }}
              >
                <cat.icon size={20} style={{ color: cat.color }} />
              </div>
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900">
                {cat.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {cat.resources.map((resource) => (
                <div
                  key={resource.title}
                  className="p-4 bg-white border border-slate-100 rounded-xl hover:border-amber-200 hover:shadow-sm transition-all group"
                >
                  <span
                    className="inline-block text-xs font-bold font-[family-name:var(--font-poppins)] uppercase px-2 py-0.5 rounded mb-2"
                    style={{
                      backgroundColor: cat.color + "18",
                      color: cat.color,
                    }}
                  >
                    {resource.subject}
                  </span>
                  <h3 className="font-[family-name:var(--font-inter)] text-sm font-semibold text-slate-900 mb-3 leading-snug">
                    {resource.title}
                  </h3>
                  <button className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-amber-600 transition-colors font-[family-name:var(--font-poppins)] group-hover:text-amber-600">
                    <Download size={13} />
                    Download {resource.type}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 text-center bg-slate-50 rounded-2xl p-8 border border-slate-100">
        <p className="text-slate-600 font-[family-name:var(--font-inter)] mb-2">
          Have a resource you'd like us to add?
        </p>
        <p className="text-sm text-slate-400 font-[family-name:var(--font-inter)]">
          We're always growing the Resource Center. Reach out to our editorial team.
        </p>
      </div>
    </div>
  );
}
