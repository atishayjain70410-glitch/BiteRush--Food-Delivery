const offers = [
  {
    type: "FIRST ORDER",
    title: "Get 50% OFF",
    description: "Use code: BITE50",
    button: "Order Now →",
    emoji: "🍔",
    className: "offer-orange",
  },
  {
    type: "WEEKEND SPECIAL",
    title: "Buy 1 Get 1",
    description: "On selected restaurants",
    button: "Explore →",
    emoji: "🍕",
    className: "offer-purple",
  },
];

function Offers() {
  return (
    <section className="offers">

      <div className="container">

        <div className="section-heading">

          <div>
            <p className="section-label">
              DEALS & DISCOUNTS
            </p>

            <h2>
              Crazy <span>offers 🎉</span>
            </h2>
          </div>

        </div>

        <div className="offer-grid">

          {offers.map((offer) => (
            <div
              className={`offer-card ${offer.className}`}
              key={offer.title}
            >

              <div>

                <span>
                  {offer.type}
                </span>

                <h3>
                  {offer.title}
                </h3>

                <p>
                  {offer.description}
                </p>

                <button>
                  {offer.button}
                </button>

              </div>

              <div className="offer-emoji">
                {offer.emoji}
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Offers;