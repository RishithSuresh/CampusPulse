"use client";

import { FormEvent, useState } from "react";
import { gradeOptions } from "@/lib/cgpa";

type CourseDraft = {
  name: string;
  credit: string;
  grade: string;
};

type CalculationResult = {
  cgpa: number;
  totalCredits: number;
  courses: Array<{
    name: string;
    credit: number;
    grade: string;
    points: number;
  }>;
};

const initialCourses: CourseDraft[] = [
  { name: "Mathematics", credit: "3", grade: "9" },
  { name: "Programming", credit: "4", grade: "10" },
];

export default function Home() {
  const [courses, setCourses] = useState<CourseDraft[]>(initialCourses);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const updateCourse = (index: number, field: keyof CourseDraft, value: string) => {
    setCourses((current) =>
      current.map((course, courseIndex) =>
        courseIndex === index ? { ...course, [field]: value } : course,
      ),
    );
  };

  const addCourse = () => {
    setCourses((current) => [...current, { name: "", credit: "3", grade: "10" }]);
  };

  const removeCourse = (index: number) => {
    setCourses((current) => current.filter((_, courseIndex) => courseIndex !== index));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/cgpa", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          courses: courses.map((course) => ({
            name: course.name,
            credit: Number(course.credit),
            grade: course.grade,
          })),
        }),
      });

      const payload = (await response.json()) as CalculationResult & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Calculation failed.");
      }

      setResult(payload);
    } catch (submissionError) {
      setResult(null);
      setError(submissionError instanceof Error ? submissionError.message : "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">CampusPulse</p>
          <h1>Quick CGPA calculator.</h1>
          <p className="hero-copy">Enter your subjects, credits, and grade points. Get the result instantly.</p>
        </div>
      </section>

      <section className="workspace">
        <form className="calculator-card" onSubmit={handleSubmit}>
          <div className="card-header">
            <div>
              <p className="section-label">Semester input</p>
              <h2>Fill in your courses</h2>
            </div>
            <button type="button" className="secondary-button" onClick={addCourse}>
              Add course
            </button>
          </div>

          <div className="course-list">
            {courses.map((course, index) => (
              <article className="course-row" key={`${course.name}-${index}`}>
                <div className="field-group grow">
                  <label htmlFor={`name-${index}`}>Course name</label>
                  <input
                    id={`name-${index}`}
                    value={course.name}
                    onChange={(event) => updateCourse(index, "name", event.target.value)}
                    placeholder="e.g. Database Systems"
                  />
                </div>

                <div className="field-group narrow">
                  <label htmlFor={`credit-${index}`}>Credits</label>
                  <input
                    id={`credit-${index}`}
                    type="number"
                    min="1"
                    step="1"
                    value={course.credit}
                    onChange={(event) => updateCourse(index, "credit", event.target.value)}
                  />
                </div>

                <div className="field-group narrow">
                  <label htmlFor={`grade-${index}`}>Grade</label>
                  <select
                    id={`grade-${index}`}
                    value={course.grade}
                    onChange={(event) => updateCourse(index, "grade", event.target.value)}
                  >
                    {gradeOptions.map((grade) => (
                      <option key={grade} value={String(grade)}>
                        {grade}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  className="ghost-button"
                  onClick={() => removeCourse(index)}
                  disabled={courses.length === 1}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>

          <div className="actions">
            <button type="submit" className="primary-button" disabled={isLoading}>
              {isLoading ? "Calculating..." : "Calculate CGPA"}
            </button>
            <p className="hint">Grade scale: 10 to 0.</p>
          </div>

          {error ? <p className="error-banner">{error}</p> : null}
        </form>

        <aside className="result-card">
          <p className="section-label">Result</p>
          <h2>{result ? result.cgpa.toFixed(2) : "--.--"}</h2>
          <p className="result-copy">CGPA</p>

          <div className="result-meta">
            <div>
              <span>Total credits</span>
              <strong>{result ? result.totalCredits : "0"}</strong>
            </div>
            <div>
              <span>Courses</span>
              <strong>{result ? result.courses.length : "0"}</strong>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}