import React from 'react'
import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import vscodeLogo from './flender-devdays-keynote/anwb-devday/data/logos/vscode.svg'
import copilotCliLogo from './flender-devdays-keynote/anwb-devday/data/logos/github-copilot-cli.png'
import copilotAppLogo from './flender-devdays-keynote/anwb-devday/data/logos/github-copilot-app.png'
import styles from './DevToolsEvolutionSlide.module.css'

const eras = [
  {
    id: 'ide',
    icon: '🖥️',
    label: 'IDE',
    name: 'Integrated Dev Environment',
    desc: 'GUI-first. Extensions. Language servers. Deep integration. Still the powerhouse for complex projects.',
    era: '2000s–2020s',
    glow: 'var(--blue-glow)',
    exampleLogo: vscodeLogo,
    exampleAlt: 'VS Code',
    exampleLabel: 'VS Code',
  },
  {
    id: 'tui',
    icon: '⌨️',
    label: 'TUI',
    name: 'Terminal UI Renaissance',
    desc: 'CLI-native agents. Headless workflows. Lightweight, fast, perfect for agent-driven iteration.',
    era: '2025–2026',
    glow: 'var(--purple)',
    exampleLogo: copilotCliLogo,
    exampleAlt: 'GitHub Copilot CLI',
    exampleLabel: 'Copilot CLI',
  },
  {
    id: 'ade',
    icon: '🤖',
    label: 'ADE',
    name: 'Agent Development Environment',
    desc: 'Agents orchestrate. Humans steer. Purpose-built for autonomous, multi-step engineering.',
    era: '2026 →',
    glow: 'var(--green)',
    exampleLogo: copilotAppLogo,
    exampleAlt: 'GitHub Copilot App',
    exampleLabel: 'Copilot App',
  },
]

export default function DevToolsEvolutionSlide({ index, project }) {
  return (
    <Slide index={index} className={styles.devToolsEvolution}>
      <div className="accent-bar" />
      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />
      <div className={`orb ${styles.orb3}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.header}>
          <Editable as="h2" id="slide.title" className={styles.title}>
            Developer Tools Are Evolving
          </Editable>
          <Editable as="p" id="slide.subtitle" className={styles.subtitle}>
            An improving experience for humans and agents to collaborate
          </Editable>
        </div>

        <div className={styles.timeline}>
          {eras.map((era, i) => (
            <React.Fragment key={era.id}>
              <div className={styles.eraColumn} style={{ '--era-glow': era.glow }}>
                <div
                  className={`${styles.eraCard} ${styles[`era${i}`]}`}
                  style={{ '--era-glow': era.glow }}
                >
                  <div className={styles.eraIcon}>{era.icon}</div>
                  <div className={styles.eraLabel}>{era.label}</div>
                  <div className={styles.eraName}>
                    <Editable as="span" id={`slide.eras.${era.id}.name`}>
                      {era.name}
                    </Editable>
                  </div>
                  <div className={styles.eraDesc}>
                    <Editable as="span" id={`slide.eras.${era.id}.desc`}>
                      {era.desc}
                    </Editable>
                  </div>
                  <div className={styles.eraDate}>{era.era}</div>
                </div>
                <div className={styles.exampleBadge}>
                  {era.exampleLogo ? (
                    <img src={era.exampleLogo} alt={era.exampleAlt} className={styles.exampleLogo} />
                  ) : (
                    <span className={styles.examplePlaceholder}>TBD</span>
                  )}
                  <span className={styles.exampleLabel}>{era.exampleLabel}</span>
                </div>
              </div>
              {i < eras.length - 1 && (
                <div className={styles.arrow}>→</div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className={styles.punchline}>
          <Editable as="p" id="slide.punchline" className={styles.punchlineText}>
            Evolution, not elimination — different tools for different moments.
          </Editable>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="slide.footer">Flender DevDays</Editable>} />
    </Slide>
  )
}
