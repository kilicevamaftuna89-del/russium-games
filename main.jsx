
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const games = [
  { icon: "🔎", title: "Грамматический детектив", category: "Грамматика", level: "Начальный", description: "Раскрывай грамматические загадки." },
  { icon: "⚡", title: "Орфографический блиц", category: "Орфография", level: "Средний", description: "Проверь свою грамотность на скорость." },
  { icon: "🧬", title: "Морфология Quest", category: "Морфология", level: "Средний", description: "Исследуй части речи и их секреты." },
  { icon: "📚", title: "Литературная галактика", category: "Литература", level: "Продвинутый", description: "Путешествуй по миру произведений." },
  { icon: "🏆", title: "Национальный сертификат", category: "Подготовка", level: "Эксперт", description: "Тренируйся в формате экзамена." },
  { icon: "📖", title: "Reading Challenge", category: "Чтение", level: "Средний", description: "Учись понимать тексты и анализировать их." },
  { icon: "💎", title: "Vocabulary Battle", category: "Лексика", level: "Средний", description: "Пополняй словарный запас." }
];

const questions = [
  {
    question: "В каком слове пишется НН?",
    options: ["Ветре..ый день", "Кожа..ый портфель", "Стекля..ая ваза", "Серебря..ый браслет"],
    answer: 2,
    explanation: "Слово «стеклянный» — исключение, в нём пишется НН."
  },
  {
    question: "Укажите имя существительное.",
    options: ["Красивый", "Бегать", "Красота", "Быстро"],
    answer: 2,
    explanation: "Красота — имя существительное, обозначает предмет или понятие."
  },
  {
    question: "В каком слове пишется приставка ПРЕ-?",
    options: ["Пр..ехать", "Пр..красный", "Пр..школьный", "Пр..открыть"],
    answer: 1,
    explanation: "Прекрасный означает очень красивый. Здесь ПРЕ- близка по значению к слову «очень»."
  },
  {
    question: "Укажите сложное предложение.",
    options: [
      "Наступил вечер.",
      "Солнце скрылось, и на небе появились звёзды.",
      "Я читаю интересную книгу.",
      "Тихий зимний вечер."
    ],
    answer: 1,
    explanation: "В предложении две грамматические основы: солнце скрылось; звёзды появились."
  },
  {
    question: "Какой частью речи является слово «пятеро»?",
    options: ["Существительное", "Прилагательное", "Числительное", "Наречие"],
    answer: 2,
    explanation: "Пятеро — собирательное числительное."
  }
];

function App() {
  const [tab, setTab] = useState("Главная");
  const [xp, setXp] = useState(() => Number(localStorage.getItem("russium-xp") || 0));
  const [completed, setCompleted] = useState(() => Number(localStorage.getItem("russium-completed") || 0));
  const [activeGame, setActiveGame] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    localStorage.setItem("russium-xp", xp);
    localStorage.setItem("russium-completed", completed);
  }, [xp, completed]);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
    }
  }, []);

  const level = xp >= 1000 ? "Легенда языка" :
    xp >= 500 ? "Архитектор слов" :
    xp >= 200 ? "Мастер грамматики" :
    xp >= 50 ? "Исследователь" : "Новичок";

  const nextLevel = xp >= 1000 ? 1000 :
    xp >= 500 ? 1000 :
    xp >= 200 ? 500 :
    xp >= 50 ? 200 : 50;

  const progress = Math.min(100, Math.round((xp / nextLevel) * 100));

  function startTest(game) {
    setActiveGame(game);
    setQuestionIndex(0);
    setSelected(null);
    setChecked(false);
    setCorrect(0);
    setFinished(false);
  }

  function checkAnswer() {
    if (selected === null || checked) return;
    setChecked(true);
    if (selected === questions[questionIndex].answer) {
      setCorrect(correct + 1);
      setXp(x => x + 10);
    }
  }

  function nextQuestion() {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex(questionIndex + 1);
      setSelected(null);
      setChecked(false);
    } else {
      setFinished(true);
      setCompleted(c => c + 1);
      if (correct === questions.length) setXp(x => x + 50);
    }
  }

  function closeGame() {
    setActiveGame(null);
    setFinished(false);
  }

  const tabs = ["Главная", "Игры", "Тесты", "Прогресс", "Учитель", "Premium"];

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="brand-icon">✦</div>
          <div>
            <h2>RUSSIUM</h2>
            <span>LANGUAGE UNIVERSE</span>
          </div>
        </div>
        <div className="profile">
          <span>⭐ {xp} XP</span>
          <div className="avatar">👩‍🚀</div>
        </div>
      </header>

      <main>
        {activeGame ? (
          <section className="quiz">
            <button className="back-button" onClick={closeGame}>← Назад</button>
            {finished ? (
              <div className="result">
                <div className="result-icon">🏆</div>
                <h1>Миссия завершена!</h1>
                <p>Правильных ответов: {correct} из {questions.length}</p>
                <h2>+{correct * 10 + (correct === questions.length ? 50 : 0)} XP</h2>
                <button className="primary" onClick={closeGame}>Вернуться в галактику</button>
              </div>
            ) : (
              <>
                <div className="quiz-top">
                  <span>МИССИЯ · {activeGame.title}</span>
                  <span>{questionIndex + 1}/{questions.length}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} />
                </div>
                <h2>{questions[questionIndex].question}</h2>
                <div className="options">
                  {questions[questionIndex].options.map((option, index) => (
                    <button
                      key={index}
                      className={`option ${selected === index ? "selected" : ""} ${checked && index === questions[questionIndex].answer ? "good" : ""} ${checked && selected === index && selected !== questions[questionIndex].answer ? "bad" : ""}`}
                      onClick={() => !checked && setSelected(index)}
                    >
                      <span>{["A", "B", "C", "D"][index]}</span>
                      {option}
                    </button>
                  ))}
                </div>
                {checked && (
                  <div className="explanation">
                    {selected === questions[questionIndex].answer ? "✨ Верно! +10 XP" : "💡 Попробуй запомнить правило."}
                    <p>{questions[questionIndex].explanation}</p>
                  </div>
                )}
                {!checked ? (
                  <button className="primary" disabled={selected === null} onClick={checkAnswer}>Проверить ответ</button>
                ) : (
                  <button className="primary" onClick={nextQuestion}>
                    {questionIndex + 1 === questions.length ? "Завершить миссию" : "Следующий вопрос →"}
                  </button>
                )}
              </>
            )}
          </section>
        ) : (
          <>
            {tab === "Главная" && (
              <>
                <section className="hero">
                  <div className="hero-content">
                    <span className="tag">✦ ТВОЯ ОБРАЗОВАТЕЛЬНАЯ ВСЕЛЕННАЯ</span>
                    <h1>Учись.<br /><span>Играй.</span><br />Покоряй галактику.</h1>
                    <p>Преврати изучение русского языка в настоящее приключение.</p>
                    <button className="primary" onClick={() => setTab("Игры")}>Начать путешествие →</button>
                  </div>
                  <div className="planet">🪐</div>
                  <div className="stars">✦　 ·　 ✧　 ·　 ✦</div>
                </section>

                <section className="stats">
                  <div><strong>{xp}</strong><span>Всего XP</span></div>
                  <div><strong>{completed}</strong><span>Миссий пройдено</span></div>
                  <div><strong>{level}</strong><span>Твой уровень</span></div>
                </section>

                <section className="section">
                  <div className="section-heading">
                    <div><span className="tag">ТВОЁ ПУТЕШЕСТВИЕ</span><h2>Выбери миссию</h2></div>
                    <button className="text-button" onClick={() => setTab("Игры")}>Все игры →</button>
                  </div>
                  <div className="cards">
                    {games.slice(0, 3).map((game, i) => (
                      <article className="game-card" key={game.title}>
                        <div className="game-icon">{game.icon}</div>
                        <span className="tag">{game.category}</span>
                        <h3>{game.title}</h3>
                        <p>{game.description}</p>
                        <button className="card-button" onClick={() => startTest(game)}>Играть →</button>
                      </article>
                    ))}
                  </div>
                </section>
              </>
            )}

            {tab === "Игры" && (
              <section className="section">
                <span className="tag">ИССЛЕДУЙ ВСЕЛЕННУЮ</span>
                <h1>Игровая галактика</h1>
                <p>Выбери направление и отправляйся в новую миссию.</p>
                <div className="cards">
                  {games.map(game => (
                    <article className="game-card" key={game.title}>
                      <div className="game-icon">{game.icon}</div>
                      <span className="tag">{game.category}</span>
                      <h3>{game.title}</h3>
                      <p>{game.description}</p>
                      <small>Уровень: {game.level}</small>
                      <button className="card-button" onClick={() => startTest(game)}>Начать миссию →</button>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {tab === "Тесты" && (
              <section className="section">
                <span className="tag">ПРОВЕРЬ СЕБЯ</span>
                <h1>Центр испытаний</h1>
                <p>Тренируй знания и готовься к национальному сертификату.</p>
                <div className="test-panel">
                  <div className="game-icon">🎓</div>
                  <h2>Тренировочный тест по русскому языку</h2>
                  <p>5 вопросов · Грамматика · Орфография · Синтаксис</p>
                  <button className="primary" onClick={() => startTest({ title: "Тренировочный тест" })}>Начать тест →</button>
                </div>
              </section>
            )}

            {tab === "Прогресс" && (
              <section className="section">
                <span className="tag">ТВОИ ДОСТИЖЕНИЯ</span>
                <h1>Мой прогресс</h1>
                <div className="progress-card">
                  <div className="game-icon">🚀</div>
                  <h2>{level}</h2>
                  <p>{xp} XP накоплено</p>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
                  <p>{xp} / {nextLevel} XP до следующего уровня</p>
                </div>
                <div className="stats">
                  <div><strong>{completed}</strong><span>Пройдено миссий</span></div>
                  <div><strong>{xp}</strong><span>Заработано XP</span></div>
                </div>
                <h2>Твои достижения</h2>
                <div className="achievement-list">
                  <div>🌟 Первый шаг <span>{xp >= 10 ? "Открыто" : "Закрыто"}</span></div>
                  <div>⚡ Исследователь <span>{xp >= 50 ? "Открыто" : "Закрыто"}</span></div>
                  <div>🏆 Мастер грамматики <span>{xp >= 200 ? "Открыто" : "Закрыто"}</span></div>
                  <div>👑 Легенда языка <span>{xp >= 1000 ? "Открыто" : "Закрыто"}</span></div>
                </div>
              </section>
            )}

            {tab === "Учитель" && (
              <section className="section">
                <span className="tag">TEACHER SPACE</span>
                <h1>Пространство учителя</h1>
                <p>Инструменты для организации обучения и контроля результатов.</p>
                <div className="teacher-grid">
                  <div className="teacher-card"><span>📝</span><h3>Создать задание</h3><p>Подготовка упражнений и тестов.</p></div>
                  <div className="teacher-card"><span>📊</span><h3>Анализ результатов</h3><p>Просмотр учебного прогресса.</p></div>
                  <div className="teacher-card"><span>👥</span><h3>Ученики</h3><p>Организация учебных групп.</p></div>
                  <div className="teacher-card"><span>📚</span><h3>Библиотека</h3><p>Материалы по русскому языку и литературе.</p></div>
                </div>
                <p className="notice">Демонстрационный интерфейс. Подключение учеников, создание заданий и аналитика появятся на следующем этапе.</p>
              </section>
            )}

            {tab === "Premium" && (
              <section className="section premium">
                <div className="premium-symbol">✦</div>
                <span className="tag">RUSSIUM PREMIUM</span>
                <h1>Открой больше возможностей</h1>
                <p>Больше тренировок, новые испытания и расширенные возможности обучения.</p>
                <div className="premium-list">
                  <div>✦ Расширенная библиотека тестов</div>
                  <div>✦ Дополнительные игровые миссии</div>
                  <div>✦ Подготовка к национальному сертификату</div>
                  <div>✦ Подробная статистика обучения</div>
                </div>
                <button className="primary" onClick={() => alert("Premium скоро появится!")}>Скоро доступно</button>
                <p className="notice">Оплата и подписка пока не подключены.</p>
              </section>
            )}
          </>
        )}
      </main>

      <nav className="bottom-nav">
        {tabs.map((item, i) => (
          <button key={item} className={tab === item ? "active" : ""} onClick={() => { setTab(item); setActiveGame(null); }}>
            <span>{["🌌", "🎮", "📝", "🏆", "👩‍🏫", "💎"][i]}</span>
            <small>{item}</small>
          </button>
        ))}
      </nav>

      <footer>RUSSIUM <span>✦</span> LANGUAGE UNIVERSE</footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
