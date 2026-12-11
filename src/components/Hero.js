import { icon } from "../lib/icons.js";

const ALANA_PORTRAIT_WEBP = "/assets/alana-standing-arms-crossed-crop.webp";
const ALANA_PORTRAIT_PNG = "/assets/alana-standing-arms-crossed-crop.png";
const ALANA_PORTRAIT_WIDTH = 500;
const ALANA_PORTRAIT_HEIGHT = 581;

export function Hero() {
  return `
    <section class="hero" id="home">
      <div class="shell hero-grid">
        <div class="hero-copy reveal">
          <p class="eyebrow"><span></span> Alana K. Vandeveer</p>
          <h1>
            <span class="title-small">The</span>
            <span class="title-main">Alana</span>
            <span class="title-show">Show</span>
          </h1>
          <p class="hero-line">All over the <em>map</em> so you don’t have to be.</p>
          <p class="hero-intro">
            Hi, I’m Alana. Glad you’re here. I sit down with people from all over to hear what they do, what they’ve learned, and what’s on their minds.
          </p>

          <div class="hero-actions">
            <a class="button button-gold" href="#watch">${icon("play")} Watch featured conversation</a>
            <a class="button button-ghost" href="/episodes/">Explore all ${icon("arrow")}</a>
          </div>

          <div class="hero-credentials" aria-label="Show details">
            <span>South Florida radio</span>
            <span>Worldwide streaming</span>
            <span>Independent editorial voice</span>
          </div>
        </div>

        <div class="portrait-stage reveal reveal-delay">
          <div class="portrait-frame">
            <div class="portrait-inner">
              <div class="portrait-motion" aria-hidden="true">
                <span class="portrait-motion-ring portrait-motion-ring-one"></span>
                <span class="portrait-motion-ring portrait-motion-ring-two"></span>
                <span class="portrait-motion-beam"></span>
                <span class="portrait-motion-glint"></span>
              </div>
              <picture class="portrait-photo">
                <source srcset="${ALANA_PORTRAIT_WEBP}" type="image/webp">
                <img src="${ALANA_PORTRAIT_PNG}" alt="Alana K. Vandeveer, host of The Alana Show, standing with her arms crossed" width="${ALANA_PORTRAIT_WIDTH}" height="${ALANA_PORTRAIT_HEIGHT}" fetchpriority="high" decoding="async">
              </picture>
            </div>
          </div>
          <div class="portrait-caption">
            <span class="sr-only">Hosted by</span>
            <span>HOST, THE ALANA SHOW</span>
            <strong>Alana K. Vandeveer</strong>
          </div>
        </div>
      </div>
      <div class="editorial-ticker" aria-hidden="true">
        <div class="editorial-ticker-track">
          <div class="editorial-ticker-set">
            <span>REAL CONVERSATIONS</span><i></i><span>DISTINCT VOICES</span><i></i><span>ALL OVER THE MAP</span><i></i>
          </div>
          <div class="editorial-ticker-set">
            <span>REAL CONVERSATIONS</span><i></i><span>DISTINCT VOICES</span><i></i><span>ALL OVER THE MAP</span><i></i>
          </div>
        </div>
      </div>
    </section>
  `;
}
