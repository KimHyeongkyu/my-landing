import { content } from './content'
import { Waitlist } from './components/Waitlist'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#hero" aria-label={`${content.brand.name} 홈`}>
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3v3M5.64 5.64l2.12 2.12M3 12h3M18 12h3M16.24 7.76l2.12-2.12" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </span>
            <span>{content.brand.name}</span>
          </a>
          <nav className="main-nav" aria-label="섹션 이동">
            {content.nav.map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id={content.hero.id}>
          <div className="hero-content">
            <p className="eyebrow">구독 결제 관리의 시작</p>
            <h1>{content.hero.title.split('\n').map((line, index) => (
              <span key={line}>{line}{index === 0 && <br />}</span>
            ))}</h1>
            <p className="hero-description">
              {content.hero.description.split('\n').map((line) => (
                <span key={line}>{line}<br /></span>
              ))}
            </p>
            <a className="primary-button" href="#waitlist">
              {content.hero.button}
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="wallet-card">
              <div className="wallet-top">
                <span>이번 달 구독료</span>
                <span className="status-dot"></span>
              </div>
              <strong>149,800원</strong>
              <div className="mini-chart">
                {[42, 58, 46, 72, 64, 88, 76].map((height, index) => (
                  <span key={index} style={{ height: `${height}%` }}></span>
                ))}
              </div>
            </div>
            <div className="notice-card">
              <span className="notice-icon">✓</span>
              <div>
                <small>결제일 알림</small>
                <strong>3일 후 결제 예정</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="diagnostic-section section" id={content.diagnostic.id}>
          <div className="section-heading">
            <p className="eyebrow">놓친 구독료 진단</p>
            <h2>{content.diagnostic.title}</h2>
            <p>{content.diagnostic.description}</p>
          </div>
          <div className="diagnostic-preview">
            {content.diagnostic.fields.map((field) => (
              <div className="preview-field" key={field.label}>
                <label>{field.label}</label>
                <div className="field-placeholder">{field.placeholder}</div>
              </div>
            ))}
            <a className="primary-button preview-button" href="#result">
              {content.diagnostic.button}
            </a>
          </div>
        </section>

        <section className="result-section section" id={content.result.id}>
          <div className="section-heading">
            <p className="eyebrow">진단 결과</p>
            <h2>{content.result.title}</h2>
          </div>
          <div className="result-card">
            <div className="result-items">
              {content.result.items.map((item, index) => (
                <div className={index === 2 ? 'result-item highlight' : 'result-item'} key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <p className="result-notice">
              <span aria-hidden="true">i</span>
              {content.result.notice}
            </p>
            <button className="secondary-button" type="button">
              {content.result.button}
            </button>
          </div>
        </section>

        <section className="about-section section" id={content.about.id}>
          <div className="section-heading">
            <p className="eyebrow">구독 알리미 소개</p>
            <h2>{content.about.title}</h2>
            <p>{content.about.description}</p>
          </div>
          <div className="feature-grid">
            {content.about.cards.map((card, index) => (
              <article className="feature-card" key={card.title}>
                <div className="feature-icon" aria-hidden="true">
                  {index === 0 && (
                    <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M3 10h18M7 15h4" /></svg>
                  )}
                  {index === 1 && (
                    <svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 8h8M8 12h5M8 16h7" /></svg>
                  )}
                  {index === 2 && (
                    <svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
                  )}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section" id={content.faq.id}>
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2>{content.faq.title}</h2>
          </div>
          <div className="faq-list">
            {content.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist />

        <section className="cta-section" id={content.cta.id}>
          <div>
            <p className="eyebrow">한 번의 확인으로 새는 비용을 줄이세요</p>
            <h2>{content.cta.title}</h2>
            <p>{content.cta.description}</p>
          </div>
          <a className="primary-button light-button" href="#diagnostic">
            {content.cta.button}
            <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>
    </>
  )
}

export default App
