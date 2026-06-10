import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import qrCode from './flender-devdays-keynote/data/logos/qr-code.png'
import styles from './ThankYouSlide.module.css'

export default function ThankYouSlide({ index }) {
  return (
    <Slide index={index} className={styles.thankYou}>
      <div className="accent-bar" />

      <div className={`orb ${styles.orb1}`} />
      <div className={`orb ${styles.orb2}`} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.content}>
          <div className={styles.textBlock}>
            <Editable as="h1" id="slide.title" className={styles.title}>Thank You</Editable>
            <div className={styles.divider} />
            <Editable as="p" id="slide.subtitle" className={styles.subtitle}>
              {"Let's build something great \u2014 together."}
            </Editable>
          </div>
          <div className={styles.qrBlock}>
            <img src={qrCode} alt="QR Code" className={styles.qrImage} />
            <Editable as="p" id="slide.qrLabel" className={styles.qrLabel}>Scan to connect</Editable>
          </div>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="slide.footer">Flender DevDays</Editable>} />
    </Slide>
  )
}
