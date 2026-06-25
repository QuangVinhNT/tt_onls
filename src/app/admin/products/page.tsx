import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import FunctionalTab from "./_components/FunctionalTab";
import ProductsSection from "./_components/ProductsSection";

const ProductsPage = () => {
	return (
		<main className={"my-20 px-4 md:ml-60 md:flex-1"}>
			<div className={"lg:flex items-center justify-between gap-16"}>
				<Field
					orientation={"horizontal"}
					className={
						"mt-4 md:max-w-100 md:mx-auto lg:mx-0 lg:flex-1 lg:max-w-none"
					}
				>
					<Input
						type={"search"}
						placeholder={"Tìm kiếm sản phẩm..."}
						className={"text-sm"}
					/>
					<Button className={"cursor-pointer"}>Tìm kiếm</Button>
				</Field>
				<FunctionalTab />
			</div>
			<ProductsSection />
		</main>
	);
};

export default ProductsPage;
