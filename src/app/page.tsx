import Hero from "@/components/storefront/home/hero";
import LatestArrivals from "@/components/storefront/home/latest-arrivals";
import ShopTopsCarousel from "@/components/storefront/home/shop-tops";
import BrandMarquee from "@/components/storefront/home/brand-marquee";
import CustomerReviews from "@/components/storefront/home/customer-reviews";
import SiteFeatures from "@/components/storefront/home/site-features";

const Page = () => {
  return (
    <main>
      <Hero />
      <LatestArrivals />
      <ShopTopsCarousel />
      <BrandMarquee />
      <CustomerReviews />
      <SiteFeatures />
    </main>
  );
};

export default Page;