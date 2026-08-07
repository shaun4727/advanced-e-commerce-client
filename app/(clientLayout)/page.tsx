import PromoBanners from '@/components/home-page/footer-banner/footer-banner';
import { ShopByCategory } from '@/components/home-page/shop-by-category/shop-by-category';
import StatsTrustBar from '@/components/home-page/statsTrustBar/trustbar';
import FeaturesBar from '@/new-features/modules/feature-bar/FeatureBar';
import { PromoCards } from '@/new-features/modules/flash-card/flash-card';
import FlashSaleCard from '@/new-features/modules/flash-sale/flash-sale-card-new';
import { HeroSection } from '@/new-features/modules/hero-section/hero-section';
import NewsletterSection from '@/new-features/modules/news-letter/news-letter-section';
import TopBrands from '@/new-features/modules/top-brand/top-brand-section';
import { getFlashSaleProductsApi } from '@/services/ProductServices';

export default async function NewHomePage() {
    const { data: flashSaleProducts } = await getFlashSaleProductsApi();
    return (
        <div>
            <HeroSection />

            <FeaturesBar />

            <div className="mt-24">
                <ShopByCategory />
            </div>

            {/* <div className="mt-24">
                <TrendingProducts />
            </div> */}

            <PromoCards />

            <FlashSaleCard product={flashSaleProducts[4]} />

            <TopBrands />

            <StatsTrustBar />
            <PromoBanners />
            <NewsletterSection />
        </div>
    );
}
