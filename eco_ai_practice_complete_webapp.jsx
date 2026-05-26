export default function EcoAIPRACTICE() {
  const features = [
    {
      title: 'AI Random Exam Generator',
      desc: 'Generate Microeconomics, Macroeconomics and Managerial Economics tests instantly.'
    },
    {
      title: 'AI Economics Tutor',
      desc: 'Ask economics questions and receive university-level explanations.'
    },
    {
      title: 'Step-by-Step Solver',
      desc: 'GDP, Keynesian Cross, Monopoly, Elasticity and Money Market solutions.'
    },
    {
      title: 'Learning Analytics',
      desc: 'Track progress, mastery, weak topics, streaks and achievements.'
    }
  ];

  const questions = [
    {
      q: 'A binding price floor creates a surplus.',
      type: 'True / False',
      answer: 'True',
      explanation:
        'When a price floor is set above equilibrium, quantity supplied exceeds quantity demanded.'
    },
    {
      q: 'GDP expenditure formula?',
      type: 'Formula',
      answer: 'GDP = C + I + G + NX',
      explanation:
        'GDP is calculated using consumption, investment, government spending and net exports.'
    },
    {
      q: 'A monopolist maximizes profit where?',
      type: 'Multiple Choice',
      answer: 'MR = MC',
      explanation:
        'Profit maximization occurs when marginal revenue equals marginal cost.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navbar */}
      <nav className="border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-blue-700">ECO AI PRACTICE</h1>
            <p className="text-sm text-slate-500">AI Economics Education Platform</p>
          </div>

          <div className="hidden md:flex gap-6 text-sm font-semibold">
            <a href="#features" className="hover:text-blue-600">Features</a>
            <a href="#practice" className="hover:text-blue-600">Practice</a>
            <a href="#dashboard" className="hover:text-blue-600">Dashboard</a>
            <a href="#tutor" className="hover:text-blue-600">AI Tutor</a>
          </div>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-blue-700 transition">
            Login
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
              AI Education Platform for Economics Students
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Master Economics with
              <span className="text-blue-600"> AI Practice</span>
            </h1>

            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Practice Microeconomics, Macroeconomics and Managerial Economics using AI-powered exercises, instant explanations and adaptive learning.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition">
                Start Practice
              </button>

              <button className="border border-slate-300 hover:border-blue-600 hover:text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg transition">
                Open AI Tutor
              </button>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border">
                <div className="text-3xl font-black text-blue-600">500+</div>
                <div className="text-sm text-slate-500">Economics Questions</div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border">
                <div className="text-3xl font-black text-cyan-600">AI</div>
                <div className="text-sm text-slate-500">Adaptive Learning</div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border">
                <div className="text-3xl font-black text-indigo-600">24/7</div>
                <div className="text-sm text-slate-500">Economics Tutor</div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-black">Practice Session</h2>
                  <p className="text-slate-500">Microeconomics • Supply & Demand</p>
                </div>

                <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold">
                  Medium
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6 mb-6 border">
                <div className="text-sm font-bold text-blue-600 mb-3">
                  TRUE / FALSE QUESTION
                </div>

                <h3 className="text-xl font-bold leading-relaxed mb-6">
                  A binding price floor creates a surplus in the market because quantity supplied exceeds quantity demanded.
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <button className="bg-green-500 text-white py-3 rounded-xl font-bold hover:scale-105 transition">
                    TRUE
                  </button>

                  <button className="bg-red-500 text-white py-3 rounded-xl font-bold hover:scale-105 transition">
                    FALSE
                  </button>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
                <div className="font-black text-blue-700 mb-2">AI Explanation</div>
                <p className="text-slate-700 leading-relaxed">
                  When a price floor is set above equilibrium price, suppliers want to supply more while consumers want to buy less. This creates excess supply, also called surplus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6">Core AI Features</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Built specifically for university economics education and exam preparation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 hover:shadow-xl transition"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-2xl font-black text-blue-600 mb-6">
                  {index + 1}
                </div>

                <h3 className="text-2xl font-black mb-4">{feature.title}</h3>

                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice */}
      <section id="practice" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="lg:w-1/3">
              <div className="sticky top-24 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
                <h3 className="text-2xl font-black mb-6">Practice Settings</h3>

                <div className="space-y-5">
                  <div>
                    <label className="block font-bold mb-2">Chapter</label>
                    <select className="w-full border border-slate-300 rounded-xl p-3">
                      <option>Microeconomics</option>
                      <option>Macroeconomics</option>
                      <option>Managerial Economics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold mb-2">Difficulty</label>
                    <select className="w-full border border-slate-300 rounded-xl p-3">
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold mb-2">Question Type</label>
                    <select className="w-full border border-slate-300 rounded-xl p-3">
                      <option>True / False</option>
                      <option>Multiple Choice</option>
                      <option>Essay</option>
                      <option>Calculation</option>
                    </select>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black text-lg transition">
                    Generate AI Test
                  </button>
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-8">
              {questions.map((q, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl text-sm font-bold">
                      {q.type}
                    </div>

                    <div className="text-slate-400 font-bold">
                      Question {index + 1}
                    </div>
                  </div>

                  <h3 className="text-2xl font-black mb-6 leading-relaxed">
                    {q.q}
                  </h3>

                  <textarea
                    placeholder="Enter your answer here..."
                    className="w-full border border-slate-300 rounded-2xl p-4 h-32 mb-6"
                  />

                  <div className="flex flex-wrap gap-4 mb-6">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold">
                      Submit Answer
                    </button>

                    <button className="border border-slate-300 px-6 py-3 rounded-xl font-bold">
                      Show Hint
                    </button>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
                    <div className="font-black text-green-700 mb-2">Correct Answer</div>
                    <div className="text-lg font-bold mb-3">{q.answer}</div>
                    <p className="text-slate-700 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard */}
      <section id="dashboard" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-5xl font-black mb-4">Student Dashboard</h2>
              <p className="text-xl text-slate-600">
                AI-powered learning analytics and progress tracking.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl px-6 py-4 shadow-sm">
              <div className="text-sm text-slate-500">Current Rank</div>
              <div className="text-2xl font-black text-blue-600">Gold Strategist</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-6 mb-10">
            <div className="bg-white rounded-3xl p-6 border shadow-sm">
              <div className="text-sm text-slate-500 mb-2">Accuracy</div>
              <div className="text-5xl font-black text-blue-600">86%</div>
            </div>

            <div className="bg-white rounded-3xl p-6 border shadow-sm">
              <div className="text-sm text-slate-500 mb-2">Practice Streak</div>
              <div className="text-5xl font-black text-orange-500">14</div>
            </div>

            <div className="bg-white rounded-3xl p-6 border shadow-sm">
              <div className="text-sm text-slate-500 mb-2">XP</div>
              <div className="text-5xl font-black text-cyan-600">3,240</div>
            </div>

            <div className="bg-white rounded-3xl p-6 border shadow-sm">
              <div className="text-sm text-slate-500 mb-2">Time Studied</div>
              <div className="text-5xl font-black text-indigo-600">72h</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-8 border shadow-sm">
              <h3 className="text-3xl font-black mb-8">Chapter Mastery</h3>

              <div className="space-y-6">
                {[
                  ['Microeconomics', '85%'],
                  ['Macroeconomics', '72%'],
                  ['Managerial Economics', '91%']
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-bold">{item[0]}</span>
                      <span className="font-black text-blue-600">{item[1]}</span>
                    </div>

                    <div className="h-4 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: item[1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border shadow-sm">
              <h3 className="text-3xl font-black mb-8">Weak Topics</h3>

              <div className="space-y-4">
                {[
                  'Elasticity',
                  'Money Market',
                  'Keynesian Cross',
                  'Cost Functions'
                ].map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-red-50 border border-red-100 rounded-2xl p-4"
                  >
                    <div className="font-bold">{topic}</div>
                    <button className="bg-red-500 text-white px-4 py-2 rounded-xl text-sm font-bold">
                      Practice
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tutor */}
      <section id="tutor" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-6">AI Economics Tutor</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Ask any economics question and receive detailed university-level explanations.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-blue-600 text-white p-6">
              <h3 className="text-2xl font-black">AI Tutor Chat</h3>
              <p className="text-blue-100">Powered by OpenAI + Economics Dataset</p>
            </div>

            <div className="p-8 space-y-6">
              <div className="bg-slate-100 rounded-2xl p-5 max-w-3xl">
                <div className="font-black text-slate-700 mb-2">Student</div>
                <p>Explain why a monopolist produces where MR = MC.</p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 ml-auto max-w-4xl">
                <div className="font-black text-blue-700 mb-2">AI Tutor</div>
                <p className="leading-relaxed text-slate-700">
                  A monopolist maximizes profit where marginal revenue equals marginal cost because this is the point where producing one additional unit adds exactly as much revenue as cost. If MR is greater than MC, producing more increases profit. If MR is less than MC, reducing output increases profit.
                </p>
              </div>
            </div>

            <div className="border-t p-6 flex gap-4">
              <input
                placeholder="Ask any economics question..."
                className="flex-1 border border-slate-300 rounded-2xl px-5 py-4"
              />

              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 rounded-2xl font-black transition">
                Ask AI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-3xl font-black mb-4">ECO AI PRACTICE</h3>
            <p className="text-slate-400 leading-relaxed">
              AI-powered economics education platform for university students.
            </p>
          </div>

          <div>
            <h4 className="font-black text-xl mb-4">Courses</h4>
            <div className="space-y-2 text-slate-400">
              <div>Microeconomics</div>
              <div>Macroeconomics</div>
              <div>Managerial Economics</div>
            </div>
          </div>

          <div>
            <h4 className="font-black text-xl mb-4">Features</h4>
            <div className="space-y-2 text-slate-400">
              <div>AI Tutor</div>
              <div>Practice Tests</div>
              <div>Analytics Dashboard</div>
            </div>
          </div>

          <div>
            <h4 className="font-black text-xl mb-4">Technology</h4>
            <div className="space-y-2 text-slate-400">
              <div>Next.js</div>
              <div>OpenAI API</div>
              <div>PostgreSQL</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
