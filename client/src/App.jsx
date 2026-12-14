import { useEffect, useState } from 'react';

const getJson = (url) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error();
    return r.json();
  });

export default function App() {
  const [items, setItems] = useState([]);
  const [contact, setContact] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    Promise.all([getJson('/api/furniture'), getJson('/api/contact')])
      .then(([f, c]) => {
        setItems(f);
        setContact(c);
      })
      .catch(() => setError(true));
  }, []);

  const call = contact && `tel:${contact.phone}`;
  const chat = (text) => `https://wa.me/923039795602?text=${encodeURIComponent(text)}`;

  return (
    <>
      <header>
        <a className="brand" href="#" aria-label="BinKhan home">
          <img src="/images/bin-khan-logo.png" alt="BinKhan logo" />
          <strong>BinKhan</strong>
        </a>
        {contact && <a className="btn" href={call}>Call us</a>}
      </header>

      <section className="hero">
        <h1>Furniture for your home</h1>
        <p>Sofas, beds, dining sets and more. See something you like? Give us a call.</p>
        {contact && (
          <div className="actions">
            <a className="btn" href={call}>Call +923110697698</a>
            <a className="btn light" href={chat('Hello BinKhan')} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
        )}
      </section>

      <main>
        <h2>Our furniture</h2>
        {error && <p>Could not load the furniture. Check that the server is running on port 5000.</p>}
        <div className="grid">
          {items.map((item) => (
            <article key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <div className="row">
                <b>{item.price}</b>
                {contact && (
                  <a href={chat(`I am interested in the ${item.name}`)} target="_blank" rel="noreferrer">Ask about this</a>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>

      {contact && (
        <footer>
          <div className="footer-brand">
            <img src="/images/bin-khan-logo.png" alt="" />
            <h2>Visit or call BinKhan</h2>
          </div>
          <p>Near Center Park Ghareeb Muhala Road Opposite Abdullah Karyana Store, Chishtiyan</p>
          <p>Monday - Sunday: 10:00 AM - 10:00 PM</p>
          <a className="btn light" href={call}>Call +923110697698</a>
        </footer>
      )}
    </>
  );
}
