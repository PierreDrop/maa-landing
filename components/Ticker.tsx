const DARK_ITEMS = ["Pâtisseries","Sandwichs","Cuisine du monde","Viennoiseries","Salades","Poisson frais","Sushis","Épiceries","Restaurants","Hôtels","Traiteurs","Cafés","Boulangeries"];
const LIGHT_ITEMS = ["Cafés","Épiceries","Hôtels","Supermarchés","Pâtisseries","Traiteurs","Restaurants","Boulangeries"];

function TickerItems({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <>
      {doubled.map((item, i) => (
        <div className="t-item" key={i}>
          <span>{item}</span><span className="t-dot" />
        </div>
      ))}
    </>
  );
}

export function TickerDark() {
  return (
    <div className="ticker dark">
      <div className="t-track">
        <TickerItems items={DARK_ITEMS} />
      </div>
    </div>
  );
}

export function TickerLight() {
  return (
    <div className="ticker dark">
      <div className="t-track rev">
        <TickerItems items={LIGHT_ITEMS} />
      </div>
    </div>
  );
}
