import { Link } from 'react-router-dom';
import { Card } from '../../../../components/card';
import { productPath, type Product } from '../../../../data/products';

const BADGE_STYLES = ['badge-primary', 'badge-secondary', 'badge-accent'];

export const ProductCard = ({ product }: { product: Product }) => {
  const to = productPath(product.slug);
  const Icon = product.icon;

  return (
    <Card>
      <h3 className="card-title flex justify-between">
        <Link to={to} className="text-success flex items-center gap-2">
          <Icon className="size-4" aria-hidden="true" />
          {product.name}
        </Link>
        <span className="badge badge-success badge-xs">NO AR</span>
      </h3>
      <Link to={to}>{product.summary}</Link>
      <div className="mt-4 flex flex-wrap gap-2">
        {product.badges.map((badge, index) => (
          <span
            key={badge}
            className={`badge ${BADGE_STYLES[index % BADGE_STYLES.length]}`}
          >
            {badge}
          </span>
        ))}
      </div>
    </Card>
  );
};
