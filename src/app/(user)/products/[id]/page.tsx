import SampleImage from "@/assets/images/sample_image.jpg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious
} from "@/components/ui/carousel";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Product } from "@/types/Product";
import { formatCurrencyVND } from "@/utils/formatCurrencyVND";
import { ArrowRight, Heart } from "lucide-react";
import Image from "next/image";
import BackButton from "../../_components/BackButton";

const sampleProduct: Product = {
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
};
const ProductDetail = () => {
	return (
		<main className={"p-4 flex-1 mt-17.5 max-w-7xl mx-auto"}>
			<BackButton />
			<div className={"md:flex md:gap-4 lg:gap-20"}>
				<Carousel className="w-full flex-1">
					<CarouselPrevious className={"cursor-pointer"}/>
					<CarouselContent>
						{sampleProduct.images.map((image, index) => (
							<CarouselItem key={index}>
								<div className="p-1">
									<Card className={"lg:h-150"}>
										<CardContent className="flex aspect-square items-center justify-center p-6">
											<Image
												src={image}
												alt={`product ${index}`}
												width={0}
												height={0}
												className={"w-full h-full object-cover"}
											/>
										</CardContent>
									</Card>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<CarouselNext className={"cursor-pointer"}/>
				</Carousel>
				<div className={"mt-12 flex-1 md:mt-0"}>
					<div className={"flex items-center justify-between"}>
						<Badge variant={"secondary"}>
							{sampleProduct.category.toUpperCase()}
						</Badge>
						<div className={"flex items-center gap-4"}>
							<Heart className={"cursor-pointer"}/>
							<Button className={"bg-shopee cursor-pointer"}>
								Shopee <ArrowRight />
							</Button>
						</div>
					</div>
					<h1 className={"mt-4 text-2xl font-bold"}>
						{sampleProduct.productName}
					</h1>
					<span className={"mt-2 font-semibold"}>
						{formatCurrencyVND(sampleProduct.price)}
					</span>
					<p className={"mt-4 text-sm text-justify"}>
						{sampleProduct.description}
					</p>
					{sampleProduct.stats && (
						<div className={"mt-4"}>
							<h1 className={"text-lg font-bold pb-2"}>
								Thông số kỹ thuật/Thành phần
							</h1>
							<hr />
							<Table>
								<TableBody>
									{Object.keys(sampleProduct.stats).map((stat, idx) => {
										const statKey =
											stat.toString() as keyof typeof sampleProduct.stats;
										return (
											<TableRow key={idx}>
												<TableCell className="font-semibold">{stat}</TableCell>
												<TableCell className="text-right">
													{sampleProduct.stats?.[statKey]}
												</TableCell>
											</TableRow>
										);
									})}
								</TableBody>
							</Table>
						</div>
					)}
				</div>
			</div>
		</main>
	);
};

export default ProductDetail;
