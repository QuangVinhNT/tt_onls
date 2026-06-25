"use client";
import SampleImage from "@/assets/images/sample_image.jpg";
import {
	Table,
	TableBody,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { Product } from "@/types/Product";
import { ChevronDown, SquarePen, Trash } from "lucide-react";
import Image from "next/image";
import { formatCurrencyVND } from "@/utils/formatCurrencyVND";
import { Badge } from "@/components/ui/badge";
import toCapitalize from "@/utils/toCapitalize";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";
import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import DeleteProductModal from "./DeleteProductModal";
import { useState } from "react";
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
const ProductsSection = () => {
	const [isShowDeleteModal, setIsShowDeleteModal] = useState(false);
	return (
		<>
			<div className={"lg:hidden"}>
				{products.map((product) => (
					<ProductCard
						key={product.id}
						product={product}
            setIsShowDeleteModal={setIsShowDeleteModal}
					/>
				))}
				<Button
					variant={"outline"}
					className={"flex mx-auto items-center mt-4"}
				>
					Xem thêm <ChevronDown />
				</Button>
			</div>
			<Table className={"mt-4 hidden lg:table"}>
				<TableHeader>
					<TableRow className={"bg-[#cecece] hover:bg-[#cecece]"}>
						<TableHead>PRODUCT</TableHead>
						<TableHead>CATEGORY</TableHead>
						<TableHead>PRICE</TableHead>
						<TableHead>STATUS</TableHead>
						<TableHead>ACTION</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{products.map((product) => (
						<TableRow
							key={product.id}
							className={"cursor-pointer"}
						>
							<TableCell className={"flex items-center gap-2"}>
								<Image
									src={product.images[0]}
									alt={`product ${product.id}`}
									width={50}
									height={50}
									className={"border border-black/10 p-1"}
								/>
								<span className={"font-medium line-clamp-1"}>
									{product.productName}
								</span>
							</TableCell>
							<TableCell>
								<Badge variant={"outline"}>
									{toCapitalize(product.category)}
								</Badge>
							</TableCell>
							<TableCell>{formatCurrencyVND(product.price)}</TableCell>
							<TableCell>
								<Badge variant={"secondary"}>Active</Badge>
							</TableCell>
							<TableCell>
								<div className={"flex items-center gap-2"}>
									<SquarePen
										size={20}
										className={"hover:text-blue-500"}
									/>
									<Trash
										size={20}
										className={"hover:text-red-500"}
									/>
								</div>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
				<TableFooter>
					<TableRow className={"hover:bg-white bg-white"}>
						<TableCell colSpan={5}>
							<Pagination className={"hidden lg:block"}>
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
						</TableCell>
					</TableRow>
				</TableFooter>
			</Table>
			{isShowDeleteModal && <DeleteProductModal setIsShowDeleteModal={setIsShowDeleteModal}/>}
		</>
	);
};

export default ProductsSection;
