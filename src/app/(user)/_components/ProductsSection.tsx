import { Product } from "@/types/Product";
import ProductCard from "./ProductCard";
import SampleImage from "@/assets/images/sample_image.jpg";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

const ProductsSection = () => {
	const products: Product[] = [
		{
			id: "1",
			category: "seating",
			productName: "The Silhouette C1 Chair",
			description:
				"Engineered for the modern curator, the Silhouette C1 strips away visual noise while providing uncompromising support. Crafted from aerospace-grade aluminum and proprietary breathable mesh, it establishes a new baseline for deep work environments.",
			price: 2500000,
			images: [SampleImage, SampleImage, SampleImage],
			stats: {
				Material: "Anodized Aluminum",
				Upholstery: "Tension-woven Mesh",
				Weight: "38 lbs",
				Warranty: "12 Years Structural",
			},
		},
		{
			id: "2",
			category: "seating",
			productName: "The Silhouette C1 Chair",
			description:
				"Engineered for the modern curator, the Silhouette C1 strips away visual noise while providing uncompromising support. Crafted from aerospace-grade aluminum and proprietary breathable mesh, it establishes a new baseline for deep work environments.",
			price: 2500000,
			images: [SampleImage, SampleImage, SampleImage],
			stats: {
				Material: "Anodized Aluminum",
				Upholstery: "Tension-woven Mesh",
				Weight: "38 lbs",
				Warranty: "12 Years Structural",
			},
		},
		{
			id: "3",
			category: "seating",
			productName: "The Silhouette C1 Chair",
			description:
				"Engineered for the modern curator, the Silhouette C1 strips away visual noise while providing uncompromising support. Crafted from aerospace-grade aluminum and proprietary breathable mesh, it establishes a new baseline for deep work environments.",
			price: 2500000,
			images: [SampleImage, SampleImage, SampleImage],
			stats: {
				Material: "Anodized Aluminum",
				Upholstery: "Tension-woven Mesh",
				Weight: "38 lbs",
				Warranty: "12 Years Structural",
			},
		},
		{
			id: "4",
			category: "seating",
			productName: "The Silhouette C1 Chair",
			description:
				"Engineered for the modern curator, the Silhouette C1 strips away visual noise while providing uncompromising support. Crafted from aerospace-grade aluminum and proprietary breathable mesh, it establishes a new baseline for deep work environments.",
			price: 2500000,
			images: [SampleImage, SampleImage, SampleImage],
			stats: {
				Material: "Anodized Aluminum",
				Upholstery: "Tension-woven Mesh",
				Weight: "38 lbs",
				Warranty: "12 Years Structural",
			},
		},
		{
			id: "5",
			category: "seating",
			productName: "The Silhouette C1 Chair",
			description:
				"Engineered for the modern curator, the Silhouette C1 strips away visual noise while providing uncompromising support. Crafted from aerospace-grade aluminum and proprietary breathable mesh, it establishes a new baseline for deep work environments.",
			price: 2500000,
			images: [SampleImage, SampleImage, SampleImage],
			stats: {
				Material: "Anodized Aluminum",
				Upholstery: "Tension-woven Mesh",
				Weight: "38 lbs",
				Warranty: "12 Years Structural",
			},
		},
	];
	return (
		<div className={"mt-4 px-4 lg:mt-0 lg:px-0"}>
			<div
				className={"flex flex-col gap-4 md:grid md:grid-cols-2 lg:grid-cols-3"}
			>
				{products.slice(0, 4).map((product) => (
					<ProductCard
						key={product.id}
						product={product}
					/>
				))}
			</div>
			<button
				className={
					"mt-8 mb-12 border border-black/10 px-4 py-2 block mx-auto lg:hidden"
				}
			>
				Xem thêm
			</button>
			<Pagination className={"hidden lg:block mt-8 mb-12 mx-auto"}>
				<PaginationContent className={"justify-center"}>
					<PaginationItem>
						<PaginationPrevious href="#" />
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="#">1</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink
							href="#"
							isActive
						>
							2
						</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationLink href="#">3</PaginationLink>
					</PaginationItem>
					<PaginationItem>
						<PaginationEllipsis />
					</PaginationItem>
					<PaginationItem>
						<PaginationNext href="#" />
					</PaginationItem>
				</PaginationContent>
			</Pagination>
		</div>
	);
};

export default ProductsSection;
