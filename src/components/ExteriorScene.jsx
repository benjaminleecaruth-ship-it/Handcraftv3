export function ExteriorScene({ onEnter, transitioning = false }) {
  return (
    <main className={`scene scene-exterior ${transitioning ? "is-transitioning" : ""}`}>
      <div className="letterbox" />
      <div className="artboard exterior-board">
        <div className="sf-sky" />
        <div className="fog-bank" />
        <div className="tower tower-transamerica" />
        <div className="tower tower-salesforce" />
        <div className="tower tower-glass-a" />
        <div className="tower tower-glass-b" />
        <div className="painted-ladies">
          <i /><i /><i /><i />
        </div>
        <div className="cable-lines" />
        <div className="street-lines" />
        <div className="cable-car">
          <span /><span /><span />
        </div>
        <div className="scooter" />
        <section className="storefront">
          <div className="store-vines" />
          <div className="store-sign">
            <span className="sign-flourish left">☼</span>
            <h1>Handcrafted<br />Records</h1>
            <p>Masters of Scale Summit</p>
            <span className="sign-flourish right">☼</span>
          </div>
          <div className="awning">
            {Array.from({ length: 10 }).map((_, i) => <i key={i} />)}
          </div>
          <div className="shop-window">
            <div className="window-poster p1" />
            <div className="window-poster p2" />
            <div className="window-record" />
            <div className="window-lava" />
            <div className="window-cat" />
            <div className="window-glow" />
          </div>
          <div className="shop-door">
            <div className="peace-glass">
              <span />
            </div>
            <b />
          </div>
          <div className="sidewalk-sign">support<br />local<br />music</div>
          <div className="string-lights">
            {Array.from({ length: 11 }).map((_, i) => <i key={i} />)}
          </div>
        </section>

        {!transitioning && (
          <div className="enter-wrap">
            <button className="enter-button" type="button" onClick={onEnter}>
              <span>♪</span> Step Inside
            </button>
            <p>a Masters of Scale listening room</p>
          </div>
        )}
      </div>
    </main>
  );
}

export function DoorScene() {
  return (
    <main className="scene scene-door">
      <div className="artboard door-board">
        <div className="door-street" />
        <div className="door-frame" />
        <div className="open-door">
          <div className="peace-glass"><span /></div>
          <b />
        </div>
        <div className="beaded-curtain">
          {Array.from({ length: 22 }).map((_, i) => <i key={i} />)}
        </div>
        <div className="warm-room-glimpse">
          <span className="crate" />
          <span className="lamp" />
          <span className="shelf" />
          <span className="rug" />
        </div>
        <div className="door-dust">
          {Array.from({ length: 25 }).map((_, i) => <i key={i} />)}
        </div>
      </div>
    </main>
  );
}
