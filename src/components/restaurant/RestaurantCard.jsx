import { Link } from "react-router-dom";
import { ArrowUpRight, Star, MapPin } from "lucide-react";

function RestaurantCard({ restaurant }) {
    return (
        <article className="restaurant-card">
            <div className="restaurant-image">
                <img src={restaurant.image} alt={restaurant.name} />

                <span className="restaurant-category">
                    {restaurant.category}
                </span>
            </div>

            <div className="restaurant-info">
                <div className="restaurant-heading">
                    <h3>{restaurant.name}</h3>

                    <span className="rating">
                        <Star size={15} fill="currentColor" />
                        {restaurant.rating}
                    </span>
                </div>

                <p>{restaurant.description}</p>

                <div className="restaurant-location">
                    <MapPin size={15} />
                    {restaurant.location}
                </div>

                <Link
                    to={`/restoran/${restaurant.slug}`}
                    className="restaurant-link"
                >
                    Lihat restoran
                    <ArrowUpRight size={18} />
                </Link>
            </div>
        </article>
    );
}

export default RestaurantCard;
