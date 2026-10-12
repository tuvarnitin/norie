'use client';

import { PRODUCTS } from '@/lib/data';
import { useShop } from '@/context/ShopContext';
import ProductImage from './ProductImage';

export default function Collection() {
  const { openProduct } = useShop();
  return (
		<section
			id="collection"
			className="sec parch"
		>
			<div className="wrap">
				<p
					className="lab"
					data-rv
				>
					The collection — four compositions
				</p>
				<h2 data-rv>Places, textures, emotions.</h2>
				<div
					className="col"
					id="colGrid"
				>
					{PRODUCTS.map((p, i) => (
						<article
							className="pc"
							data-rv
							key={p.id}
						>
							<div
								className="pi"
								style={{ background: p.bg }}
								data-cur="VIEW"
								onClick={() => openProduct(p.id)}
							>
								<ProductImage product={p} />
							</div>
							<p
								className="lab"
								style={{ marginTop: 18 }}
							>
								0{i + 1} — Eau de parfum — {p.fam.slice(0, 3).join(" / ")}
							</p>
							<h3>{p.name}</h3>
							<p>{p.desc}</p>
							<div className="pm">
								<span className="lab">From ${p.p[0]}</span>
								<button
									className="btn"
									style={{
										display: "flex",
										justifyContent: "center",
										alignItems: "center",
									}}
									onClick={() => openProduct(p.id)}
									aria-label={`View ${p.name}`}
								>
									<span>View fragrance</span>
								</button>
							</div>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
