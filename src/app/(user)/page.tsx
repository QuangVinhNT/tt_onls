import FilterSection from "./_components/FilterSection";
import HeroSection from "./_components/HeroSection";
import ProductsSection from "./_components/ProductsSection";

export default function HomePage() {
	return (
		<main className={"flex-1 mt-17.5 max-w-7xl mx-auto"}>
			<HeroSection />
			<div className={"lg:flex lg:mt-8 lg:px-4 lg:gap-8"}>
				<FilterSection />
				<ProductsSection />
			</div>
		</main>
	);
}
