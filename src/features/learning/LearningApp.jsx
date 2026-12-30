import { useState } from "react";
import { chapters, classes, subjects } from "./learningData.js";
import "./learning.css";

const iconPaths = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  back: <path d="m15 18-6-6 6-6M9 12h11" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
  flask: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M8 15h8" /></>,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h2m4 0h2m-8 4h2m4 0h2" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  leaf: <><path d="M20 4c-8 0-14 3-14 10a6 6 0 0 0 6 6c7 0 10-6 8-16Z" /><path d="M4 21c3-5 7-8 12-11" /></>,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  play: <path d="m9 6 10 6-10 6V6Z" />,
  book: <><path d="M4 4h6a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4z" /><path d="M20 4h-4a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h4z" /></>,
  quiz: <><circle cx="12" cy="12" r="9" /><path d="M9.8 9a2.3 2.3 0 1 1 4.2 1.3c-.9 1.2-2 1.2-2 3M12 17h.01" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  school: <><path d="m3 9 9-5 9 5-9 5-9-5Z" /><path d="M7 11v5c3 2 7 2 10 0v-5M21 9v6" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  feedback: <><path d="M4 5h16v12H9l-5 4z" /><path d="M8 9h8m-8 4h5" /></>,
  share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.3 1-.9 1.7-1.6-.4a8 8 0 0 1-1.4.8l-.3 1.7h-2l-.4-1.6a8 8 0 0 1-1.6 0l-.4 1.6h-2l-.3-1.7a8 8 0 0 1-1.4-.8l-1.6.4-.9-1.7 1.3-1a8 8 0 0 1-.2-1.7l-1.4-.9.7-1.8 1.6.2a8 8 0 0 1 1.1-1.1l-.2-1.6 1.8-.7.9 1.4a8 8 0 0 1 1.7 0l.9-1.4 1.8.7-.2 1.6a8 8 0 0 1 1.1 1.1l1.6-.2.7 1.8-1.4.9a8 8 0 0 1-.2 1.7Z" /></>,
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

const demoAds = {
  studynest: {
    brand: "StudyNest",
    domain: "studynest.example",
    image: "ads/studynest.svg",
    headline: "Make every study session count",
    description: "Simple tools to plan your study time and stay on track.",
    action: "Explore study tools",
  },
  brightlearn: {
    brand: "BrightLearn",
    domain: "brightlearn.example",
    image: "ads/brightlearn.svg",
    headline: "A brighter way to learn",
    description: "Explore bite-sized lessons designed for curious minds.",
    action: "Discover lessons",
  },
  skillspring: {
    brand: "SkillSpring",
    domain: "skillspring.example",
    image: "ads/skillspring.svg",
    headline: "Build skills for what comes next",
    description: "Find a learning path that fits your goals and schedule.",
    action: "View learning paths",
  },
};

function AdCard({ kind, format = "banner" }) {
  const ad = demoAds[kind];

  return (
    <aside
      className={`ad-card ad-card--${kind} ad-card--${format}`}
      aria-label={`Sponsored demo advertisement from ${ad.brand}`}
    >
      <div className="ad-meta">
        <span className="ad-label">Ad</span>
        <span>Sponsored</span>
        <span aria-hidden="true">·</span>
        <span className="ad-domain">{ad.domain}</span>
      </div>
      <div className="ad-art" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}${ad.image}`} alt="" />
      </div>
      <div className="ad-copy">
        <strong className="ad-brand">{ad.brand}</strong>
        <strong className="ad-headline">{ad.headline}</strong>
        <p>{ad.description}</p>
      </div>
      <span className="ad-cta">{ad.action}<span aria-hidden="true">↗</span></span>
    </aside>
  );
}

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  );
}

function Header({ title, onMenu, onBack, backLabel }) {
  return (
    <header className="app-header">
      {onMenu && (
        <button className="icon-button" type="button" onClick={onMenu} aria-label="Open menu">
          <Icon name="menu" />
        </button>
      )}
      {onBack && (
        <button
          className="icon-button"
          type="button"
          onClick={onBack}
          aria-label={backLabel || "Go back"}
        >
          <Icon name="back" />
        </button>
      )}
      <h1>{title}</h1>
      {!onMenu && !onBack && <BrandMark />}
    </header>
  );
}

function getYouTubeVideoId(value) {
  const video = typeof value === "string" ? value.trim() : "";
  if (/^[A-Za-z0-9_-]{11}$/.test(video)) return video;
  const match = video.match(
    /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#/].*)?$/i,
  );
  return match ? match[1] : "";
}

function YouTubePlayer({ video, title }) {
  const videoId = getYouTubeVideoId(video);
  const isConfigured = videoId.length > 0;

  return (
    <div className={`video-player${isConfigured ? "" : " video-player--unavailable"}`}>
      {isConfigured ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
          title={`${title} video`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <div className="video-unavailable-message" role="status">
          <span className="video-unavailable-icon"><Icon name="info" /></span>
          <strong>Video not linked yet</strong>
          <p>Add this lesson’s YouTube URL or 11-character video ID in the learning content to enable playback.</p>
        </div>
      )}
    </div>
  );
}

function ClassPicker({ selectedClass, onSelect, onClose }) {
  return (
    <div className="class-picker" role="dialog" aria-label="Choose your class">
      <div className="class-picker-heading">
        <h2>Select Class</h2>
        <button type="button" className="text-button" onClick={onClose}>Close</button>
      </div>
      <div className="class-grid">
        {classes.map(({ number, grade }) => (
          <button
            className={`class-card${selectedClass === number ? " is-selected" : ""}`}
            type="button"
            key={number}
            aria-pressed={selectedClass === number}
            onClick={() => onSelect(number)}
          >
            <strong>Class {number}</strong>
            <span>{grade}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Drawer({ selectedClass, onClose, onNavigate }) {
  const links = [
    { title: "Home", icon: "home", action: "home" },
    { title: "About Us", icon: "info", action: "about" },
    { title: "Feedback", icon: "feedback", action: "feedback" },
    { title: "Share App", icon: "share", action: "share" },
    { title: "Settings", icon: "settings", action: "settings" },
  ];

  return (
    <div className="drawer-backdrop" onMouseDown={onClose}>
      <aside
        className="navigation-drawer"
        aria-label="Navigation drawer"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="drawer-heading">
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close menu">
            <Icon name="menu" />
          </button>
          <BrandMark />
          <strong>Super Education</strong>
        </div>
        <div className="profile-card">
          <span className="avatar">L</span>
          <span><strong>Lakshman</strong><small>Class {selectedClass}</small></span>
        </div>
        <nav className="drawer-links" aria-label="Main navigation">
          {links.map(({ title, icon, action }, index) => (
            <button
              className={`drawer-link${index === 0 ? " is-active" : ""}`}
              type="button"
              key={action}
              onClick={() => onNavigate(action)}
            >
              <Icon name={icon} />
              <span>{title}</span>
            </button>
          ))}
        </nav>
      </aside>
    </div>
  );
}

function DesktopSidebar({ screen, selectedClass, onNavigate }) {
  const links = [
    { title: "Home", icon: "home", action: "home", active: screen === "subjects" },
    { title: "Select class", icon: "school", action: "classes", active: screen === "classes" },
    { title: "My lessons", icon: "book", action: "learning", active: screen === "chapters" || screen === "lesson" },
  ];

  return (
    <aside className="desktop-sidebar" aria-label="Learning navigation">
      <button className="desktop-brand" type="button" onClick={() => onNavigate("home")}>
        <BrandMark />
        <strong>Super Education</strong>
      </button>
      <p className="sidebar-label">YOUR LEARNING SPACE</p>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(({ title, icon, action, active }) => (
          <button
            className={`desktop-nav-link${active ? " is-active" : ""}`}
            type="button"
            key={action}
            aria-current={active ? "page" : undefined}
            onClick={() => onNavigate(action)}
          >
            <Icon name={icon} />
            <span>{title}</span>
          </button>
        ))}
      </nav>
      <div className="desktop-profile">
        <span className="avatar">L</span>
        <span><strong>Lakshman</strong><small>Class {selectedClass}</small></span>
      </div>
      <p className="sidebar-tip">Small steps today. Big progress tomorrow.</p>
    </aside>
  );
}

function DesktopAdRail() {
  return (
    <aside className="desktop-ad-rail" aria-label="Sponsored advertisements">
      <div className="ad-rail-heading">
        <span className="sidebar-label">SPONSORED</span>
        <span className="demo-ad-note">Demo placements</span>
      </div>
      <AdCard kind="brightlearn" format="rail" />
      <AdCard kind="skillspring" format="rail" />
      <p className="ad-rail-footnote">Sample layouts only. Connect Google AdSense with a publisher ID to serve ads.</p>
    </aside>
  );
}

function InfoDialog({ section, onClose }) {
  const details = {
    about: ["About Us", "Super Education makes lessons easier to explore with short, visual learning experiences."],
    feedback: ["Feedback", "We'd love to hear what would make your learning experience better."],
    share: ["Share App", "Invite a friend to explore lessons and learn with Super Education."],
    settings: ["Settings", "Your learning preferences and account settings will appear here."],
  };
  const [title, description] = details[section] || details.about;

  return (
    <div className="dialog-backdrop" onMouseDown={onClose}>
      <section
        className="info-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close dialog">×</button>
        <h2 id="dialog-title">{title}</h2>
        <p>{description}</p>
        {section === "feedback" && <textarea aria-label="Your feedback" placeholder="Write your feedback" />}
        <button className="primary-button dialog-action" type="button" onClick={onClose}>Done</button>
      </section>
    </div>
  );
}

export default function LearningApp({ onExit }) {
  const [screen, setScreen] = useState("classes");
  const [selectedClass, setSelectedClass] = useState(10);
  const [selectedSubject, setSelectedSubject] = useState("Science");
  const [selectedChapter, setSelectedChapter] = useState(chapters[0]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isClassPickerOpen, setIsClassPickerOpen] = useState(false);
  const [lessonTab, setLessonTab] = useState("overview");
  const [dialogSection, setDialogSection] = useState(null);

  const openSubjects = () => setScreen("subjects");
  const openChapters = (subject) => {
    setSelectedSubject(subject);
    setScreen("chapters");
  };
  const openLesson = (chapter) => {
    setSelectedChapter(chapter);
    setScreen("lesson");
  };

  function navigateDrawer(action) {
    setIsDrawerOpen(false);
    if (action === "home") {
      setScreen("subjects");
      return;
    }
    if (action === "share") {
      setDialogSection("share");
      return;
    }
    setDialogSection(action);
  }

  function navigateSidebar(destination) {
    if (destination === "home") {
      setScreen("subjects");
    } else if (destination === "classes") {
      setScreen("classes");
    } else {
      setScreen("chapters");
    }
  }

  return (
    <main className="learning-app">
      <DesktopSidebar
        screen={screen}
        selectedClass={selectedClass}
        onNavigate={navigateSidebar}
      />
      <DesktopAdRail />
      {screen === "classes" && (
        <div className="learning-shell class-screen">
          <Header title="Select Class" onBack={onExit} backLabel="Welcome" />
          <p className="screen-description">Free lessons for classes 6–10. Choose your class to get started.</p>
          <div className="class-grid">
            {classes.map(({ number, grade }) => (
              <button
                className={`class-card${selectedClass === number ? " is-selected" : ""}`}
                type="button"
                key={number}
                aria-pressed={selectedClass === number}
                onClick={() => {
                  setSelectedClass(number);
                  openSubjects();
                }}
              >
                <strong>Class {number}</strong>
                <span>{grade}</span>
              </button>
            ))}
          </div>
          <AdCard kind="studynest" />
          <button className="secondary-button class-change" type="button" onClick={openSubjects}>
            Continue with Class {selectedClass}
          </button>
        </div>
      )}

      {screen === "subjects" && (
        <div className="learning-shell">
          <Header title="Super Education" onMenu={() => setIsDrawerOpen(true)} />
          <AdCard kind="brightlearn" />
          <div className="class-select-wrap">
            <button
              className={`class-select${isClassPickerOpen ? " is-open" : ""}`}
              type="button"
              aria-expanded={isClassPickerOpen}
              onClick={() => setIsClassPickerOpen((open) => !open)}
            >
              Class {selectedClass}<Icon name="chevronDown" size={16} />
            </button>
            {isClassPickerOpen && (
              <ClassPicker
                selectedClass={selectedClass}
                onSelect={(number) => {
                  setSelectedClass(number);
                  setIsClassPickerOpen(false);
                }}
                onClose={() => setIsClassPickerOpen(false)}
              />
            )}
          </div>
          <h2 className="section-title">Subjects</h2>
          <div className="subject-grid">
            {subjects.map(({ name, icon, tone }) => (
              <button
                className="subject-card"
                type="button"
                key={name}
                onClick={() => openChapters(name)}
              >
                <span className={`subject-icon subject-icon--${tone}`}><Icon name={icon} size={22} /></span>
                <strong>{name}</strong>
              </button>
            ))}
          </div>
          <AdCard kind="skillspring" />
        </div>
      )}

      {screen === "chapters" && (
        <div className="learning-shell chapter-screen">
          <Header title={selectedSubject} onMenu={() => setIsDrawerOpen(true)} />
          <div className="chapter-heading">
            <button className="icon-button" type="button" onClick={openSubjects} aria-label="Back to subjects">
              <Icon name="back" />
            </button>
          </div>
          <AdCard kind="brightlearn" />
          <div className="chapter-list">
            {chapters.map((chapter, index) => (
              <button
                className={`chapter-card${index === 0 ? " is-current" : ""}`}
                type="button"
                key={chapter.id}
                onClick={() => openLesson(chapter)}
              >
                <span className="chapter-thumbnail">Pic</span>
                <strong>{chapter.title}</strong>
                <span className="chapter-chevron" aria-hidden="true">›</span>
              </button>
            ))}
          </div>
          <AdCard kind="studynest" />
          <nav className="bottom-navigation" aria-label="App navigation">
            <button className="bottom-nav-item is-active" type="button" onClick={openSubjects}>
              <Icon name="home" /><span>Home</span>
            </button>
            <button className="bottom-nav-item" type="button" onClick={() => setIsDrawerOpen(true)}>
              <Icon name="more" /><span>More</span>
            </button>
          </nav>
        </div>
      )}

      {screen === "lesson" && (
        <div className="learning-shell lesson-screen">
          <Header title="Video lesson" onBack={() => setScreen("chapters")} backLabel="Back to chapters" />
          <YouTubePlayer video={selectedChapter.youtubeVideo} title={selectedChapter.title} />
          <h2 className="lesson-title">{selectedChapter.title}</h2>
          <p className="lesson-subtitle">Class {selectedClass}: {selectedSubject}</p>
          <div className="lesson-tabs" role="tablist" aria-label="Lesson content">
            <button
              className={lessonTab === "overview" ? "is-active" : ""}
              type="button"
              role="tab"
              aria-selected={lessonTab === "overview"}
              onClick={() => setLessonTab("overview")}
            >
              <Icon name="book" /><strong>1. Overview</strong>
            </button>
            <button
              className={lessonTab === "quiz" ? "is-active" : ""}
              type="button"
              role="tab"
              aria-selected={lessonTab === "quiz"}
              onClick={() => setLessonTab("quiz")}
            >
              <Icon name="quiz" /><strong>2. Quiz</strong>
            </button>
          </div>
          {lessonTab === "overview" ? (
            <p className="lesson-copy">Watch the lesson, then take a quick quiz to review what you learned.</p>
          ) : (
            <div className="quiz-card">
              <strong>Quick check</strong>
              <p>Are you ready to test what you learned in this chapter?</p>
              <button className="secondary-button" type="button" onClick={() => setLessonTab("overview")}>Review lesson</button>
            </div>
          )}
          <AdCard kind="brightlearn" />
        </div>
      )}

      {isDrawerOpen && (
        <Drawer
          selectedClass={selectedClass}
          onClose={() => setIsDrawerOpen(false)}
          onNavigate={navigateDrawer}
        />
      )}
      {dialogSection && (
        <InfoDialog
          section={dialogSection}
          onClose={() => setDialogSection(null)}
        />
      )}
    </main>
  );
}
