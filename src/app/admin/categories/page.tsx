import FunctionalTab from "./_components/FunctionalTab";
import CategoriesSection from "./_components/CategoriesSection";
const CategoriesPage = () => {
	return (
		<main className={"my-20 px-4 md:ml-60 md:flex-1"}>
			<FunctionalTab />
			<CategoriesSection />
		</main>
	);
};

export default CategoriesPage;
