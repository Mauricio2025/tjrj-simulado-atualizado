import React, { useMemo, useState } from "react";
import "./App.css";
import { Question, Subject, questions } from "./questions";
import jsPDF from "jspdf";
import "jspdf-autotable";

type Step = "config" | "quiz" | "result";

interface SubjectStats {
  subject: Subject;
  total: number;
  correct: number;
  percent: number;
}

function App() {
  const allSubjects: Subject[] = [
    "Língua Portuguesa",
    "Processo Civil",
    "Processo Penal",
    "Direito Constitucional",
    "Direito Administrativo",
    "Legislação TJRJ",
    "Ética",
    "Pessoas com Deficiência"
  ];

  const [step, setStep] = useState<Step>("config");
  const [selectedSubjects, setSelectedSubjects] =
    useState<Subject[]>(allSubjects);
  const [numQuestions, setNumQuestions] = useState<number>(25);
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, number | null>>({});

  // ---------------------------------------------------------------------------
  // Seleção de matérias e quantidade
  // ---------------------------------------------------------------------------
  const toggleSubject = (subject: Subject) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const startQuiz = () => {
    const filtered = questions.filter((q) =>
      selectedSubjects.includes(q.subject)
    );

    if (filtered.length === 0) {
      alert("Selecione pelo menos uma matéria que tenha questões cadastradas.");
      return;
    }

    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, numQuestions);

    const initialAnswers: Record<number, number | null> = {};
    picked.forEach((q) => {
      initialAnswers[q.id] = null;
    });

    setSelectedQuestions(picked);
    setAnswers(initialAnswers);
    setStep("quiz");
  };

  // [TREINO PORTUGUÊS] – simulado só com Língua Portuguesa do PDF 05/10/2025
  const startPortuguesePractice = () => {
    // tenta usar apenas as questões de Língua Portuguesa vindas do simulado 05/10/2025
    const portugueseFromSimulado = questions.filter(
      (q) =>
        q.subject === "Língua Portuguesa" &&
        q.source.includes("Simulado Especial TJ-RJ 05/10/2025")
    );

    const portugueseQuestions =
      portugueseFromSimulado.length > 0
        ? portugueseFromSimulado
        : questions.filter((q) => q.subject === "Língua Portuguesa");

    if (portugueseQuestions.length === 0) {
      alert("Ainda não há questões cadastradas de Língua Portuguesa.");
      return;
    }

    // embaralha todas as questões de Português – a ordem muda a cada tentativa
    const shuffled = [...portugueseQuestions].sort(
      () => Math.random() - 0.5
    );

    const initialAnswers: Record<number, number | null> = {};
    shuffled.forEach((q) => {
      initialAnswers[q.id] = null;
    });

    setSelectedQuestions(shuffled);
    setAnswers(initialAnswers);
    // força o filtro visualmente como se só Português estivesse selecionado
    setSelectedSubjects(["Língua Portuguesa"]);
    setStep("quiz");
  };

  const handleAnswerChange = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  // ---------------------------------------------------------------------------
  // Cálculo das estatísticas
  // ---------------------------------------------------------------------------
  const stats = useMemo(() => {
    if (selectedQuestions.length === 0) {
      return {
        totalQuestions: 0,
        totalAnswered: 0,
        totalCorrect: 0,
        percentGeneral: 0,
        perSubject: [] as SubjectStats[]
      };
    }

    let totalCorrect = 0;
    let totalAnswered = 0;

    const map: Record<Subject, { total: number; correct: number }> = {} as any;

    selectedQuestions.forEach((q) => {
      if (!map[q.subject]) {
        map[q.subject] = { total: 0, correct: 0 };
      }
      map[q.subject].total += 1;

      const answer = answers[q.id];
      if (answer !== null && answer !== undefined) {
        totalAnswered += 1;
        if (answer === q.correctIndex) {
          totalCorrect += 1;
          map[q.subject].correct += 1;
        }
      }
    });

    const perSubject: SubjectStats[] = Object.entries(map).map(
      ([subject, data]) => ({
        subject: subject as Subject,
        total: data.total,
        correct: data.correct,
        percent:
          data.total === 0 ? 0 : Math.round((data.correct / data.total) * 100)
      })
    );

    const percentGeneral =
      selectedQuestions.length === 0
        ? 0
        : Math.round((totalCorrect / selectedQuestions.length) * 100);

    return {
      totalQuestions: selectedQuestions.length,
      totalAnswered,
      totalCorrect,
      percentGeneral,
      perSubject
    };
  }, [selectedQuestions, answers]);

  // ---------------------------------------------------------------------------
  // Gerar PDF com gabarito e desempenho
  // ---------------------------------------------------------------------------
  const handleGeneratePdf = () => {
    if (selectedQuestions.length === 0) return;

    const doc = new jsPDF();
    const title = "Simulado TJRJ – Técnico de Atividade Judiciária (Amanda)";
    doc.setFontSize(14);
    doc.text(title, 10, 15);

    doc.setFontSize(10);
    doc.text(
      `Acertos: ${stats.totalCorrect}/${stats.totalQuestions} (${stats.percentGeneral}%)`,
      10,
      22
    );

    const tableBody = selectedQuestions.map((q, index) => {
      const userAnswerIndex = answers[q.id];
      const userAnswer =
        userAnswerIndex === null || userAnswerIndex === undefined
          ? "-"
          : `(${String.fromCharCode(65 + userAnswerIndex)}) ${
              q.options[userAnswerIndex]
            }`;

      const correctLetter = String.fromCharCode(65 + q.correctIndex);
      const correctText = `(${correctLetter}) ${q.options[q.correctIndex]}`;

      const isCorrect =
        userAnswerIndex !== null &&
        userAnswerIndex !== undefined &&
        userAnswerIndex === q.correctIndex;

      return [
        index + 1,
        q.subject,
        q.statement.length > 80
          ? q.statement.slice(0, 80) + "..."
          : q.statement,
        userAnswer,
        isCorrect ? "Certa" : "Errada",
        correctText
      ];
    });

    // @ts-ignore
    (doc as any).autoTable({
      startY: 28,
      head: [["#", "Matéria", "Enunciado", "Marcada", "Situação", "Gabarito"]],
      body: tableBody,
      styles: {
        fontSize: 8,
        cellWidth: "wrap"
      },
      columnStyles: {
        0: { cellWidth: 8 },
        1: { cellWidth: 25 },
        2: { cellWidth: 60 },
        3: { cellWidth: 40 },
        4: { cellWidth: 20 },
        5: { cellWidth: 45 }
      }
    });

    doc.save("simulado-tjrj-amanda.pdf");
  };

  // ---------------------------------------------------------------------------
  // Reset geral para novo simulado
  // ---------------------------------------------------------------------------
  const handleNewSimulation = () => {
    setStep("config");
    setSelectedSubjects(allSubjects);
    setNumQuestions(25);
    setSelectedQuestions([]);
    setAnswers({});
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Simulado TJRJ</h1>
        <p>Técnico de Atividade Judiciária – Amanda</p>
      </header>

      <main className="app-main">
        {step === "config" && (
          <section className="card">
            <h2>Configuração do simulado</h2>
            <p className="subtitle">
              Escolha as matérias e a quantidade de questões (até 25).
            </p>

            <div className="config-grid">
              <div>
                <h3>Matérias</h3>
                <div className="subjects-list">
                  {allSubjects.map((subject) => (
                    <label key={subject} className="checkbox-item">
                      <input
                        type="checkbox"
                        checked={selectedSubjects.includes(subject)}
                        onChange={() => toggleSubject(subject)}
                      />
                      <span>{subject}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h3>Quantidade de questões</h3>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={numQuestions}
                  onChange={(e) =>
                    setNumQuestions(
                      Math.max(1, Math.min(25, Number(e.target.value) || 1))
                    )
                  }
                  className="input-number"
                />
                <p className="help-text">
                  O sistema sorteia até esse número, conforme o banco de
                  questões filtrado.
                </p>

                <button className="btn-primary" onClick={startQuiz}>
                  Iniciar simulado
                </button>
              </div>
            </div>

            {/* [TREINO PORTUGUÊS] – bloco de acesso rápido na tela inicial */}
            <div className="portuguese-practice">
              <div className="portuguese-practice-text">
                <h3>📘 Treino focado em Língua Portuguesa</h3>
                <p>
                  Clique abaixo para iniciar um teste somente com as questões de
                  Língua Portuguesa do novo simulado. No final ela verá:
                </p>
                <ul>
                  <li>porcentagem de acertos só em Português;</li>
                  <li>
                    gabarito completo com o que marcou e a alternativa correta;
                  </li>
                  <li>PDF para acompanhar a evolução a cada tentativa.</li>
                </ul>
                <p className="help-text">
                  As questões são embaralhadas toda vez que o treino é iniciado,
                  usando o banco de Português do simulado TJ-RJ (05/10/2025).
                </p>
              </div>

              <button
                type="button"
                className="btn-secondary portuguese-practice-button"
                onClick={startPortuguesePractice}
              >
                Iniciar treino só de Português
              </button>
            </div>
          </section>
        )}

        {step === "quiz" && (
          <section className="card">
            <div className="quiz-header">
              <div>
                <h2>Questões ({selectedQuestions.length})</h2>
                <p className="subtitle">
                  Marque uma alternativa em cada questão. Depois clique em{" "}
                  <strong>Finalizar simulado</strong>.
                </p>
              </div>
              <button
                className="btn-secondary"
                onClick={() => setStep("config")}
              >
                Voltar à configuração
              </button>
            </div>

            <div className="questions-list">
              {selectedQuestions.map((q, index) => (
                <div key={q.id} className="question-card">
                  <div className="question-header">
                    <span className="question-number">
                      Questão {index + 1}
                    </span>
                    <span className="question-subject">{q.subject}</span>
                    <span className="question-topic">{q.topic}</span>
                  </div>

                  <p className="question-statement">{q.statement}</p>

                  <div className="options-list">
                    {q.options.map((opt, idx) => {
                      const letter = String.fromCharCode(65 + idx);
                      const checked = answers[q.id] === idx;

                      return (
                        <label key={idx} className="option-item">
                          <input
                            type="radio"
                            name={`q-${q.id}`}
                            checked={checked}
                            onChange={() => handleAnswerChange(q.id, idx)}
                          />
                          <span className="option-letter">{letter})</span>
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="question-footer">
                    <span className="question-source">{q.source}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="quiz-actions">
              <button
                className="btn-secondary"
                onClick={() => setStep("config")}
              >
                Voltar
              </button>
              <button
                className="btn-primary"
                onClick={() => setStep("result")}
              >
                Finalizar simulado
              </button>
            </div>
          </section>
        )}

        {step === "result" && (
          <section className="card">
            <div className="result-header">
              <div>
                <h2>Resultados</h2>
                <p className="subtitle">
                  Veja o desempenho geral e por matéria. Use isso para ajustar o
                  plano de estudos.
                </p>
              </div>
              <button
                className="btn-secondary"
                onClick={() => setStep("quiz")}
              >
                Voltar às questões
              </button>
            </div>

            <div className="result-summary">
              <div className="result-box">
                <span className="result-label">Acertos</span>
                <span className="result-value">
                  {stats.totalCorrect}/{stats.totalQuestions}
                </span>
              </div>
              <div className="result-box">
                <span className="result-label">% Geral</span>
                <span className="result-value">{stats.percentGeneral}%</span>
              </div>
              <div className="result-box">
                <span className="result-label">Respondidas</span>
                <span className="result-value">
                  {stats.totalAnswered}/{stats.totalQuestions}
                </span>
              </div>
            </div>

            <h3>Desempenho por matéria</h3>
            <div className="subject-stats-list">
              {stats.perSubject.map((s) => {
                const isWeak = s.percent < 70;
                return (
                  <div
                    key={s.subject}
                    className={
                      "subject-stat-card" + (isWeak ? " weak-subject" : "")
                    }
                  >
                    <div className="subject-stat-header">
                      <span className="subject-name">{s.subject}</span>
                      <span className="subject-percent">
                        {s.percent}%
                      </span>
                    </div>
                    <p className="subject-detail">
                      {s.correct} acerto(s) em {s.total} questão(ões).
                    </p>
                    {isWeak && (
                      <p className="subject-tip">
                        Focar mais nesta matéria nos próximos ciclos.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="result-actions">
              <button
                className="btn-secondary"
                onClick={handleNewSimulation}
              >
                Novo simulado
              </button>
              <button className="btn-primary" onClick={handleGeneratePdf}>
                Gerar PDF com respostas
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <span>Projeto de estudos TJRJ – feito por você para a Amanda ❤️</span>
      </footer>
    </div>
  );
}

export default App;
