export default function Footer() {
  return (
    <footer>
      <div>
        <p className="wm">NOIRÉ PARFUMS</p>
        <p style={{ marginTop: 14, maxWidth: '34ch' }}>Compositions for the moments that remain.</p>
      </div>
      <nav aria-label="Footer">
        <ul>
          <li><a href="#collection">Fragrances</a></li>
          <li><a href="#discover">Discover your scent</a></li>
          <li><a href="#set">Discovery set</a></li>
        </ul>
      </nav>
      <ul>
        <li>The house</li>
        <li><a href="#philosophy">Our philosophy</a></li>
        <li><a href="#news">Journal</a></li>
      </ul>
      <small>
        © 2026 NOIRÉ PARFUMS — a fictional brand and design prototype. No products are for sale; the bag is a
        client-side demo with no checkout.
      </small>
    </footer>
  );
}
