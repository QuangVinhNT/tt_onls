import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Product } from "@/types/Product";
import { formatCurrencyVND } from '@/utils/formatCurrencyVND';
import { ArrowRight, Heart } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';

interface IProps {
	product: Product;
}
const ProductCard = (props: IProps) => {
	return (
		<div className={"p-6 border border-black/5"}>
			<Link href={`/products/${props.product.id}`} className={"group block h-75 overflow-hidden"}>
				<Image
					src={props.product.images[0]}
					alt={`product ${props.product.id}`}
					width={0}
					height={0}
					className={"object-cover w-full h-full group-hover:scale-110 transition-all"}
				/>
			</Link>
			<div className={"flex items-center justify-between mt-4"}>
				<Badge variant={"secondary"}>
					{props.product.category.toUpperCase()}
				</Badge>
				<Heart className={"cursor-pointer"}/>
			</div>
			<Link href={`/products/${props.product.id}`} className={'mt-4 font-semibold text-xl'}>{props.product.productName}</Link>
			<p className={'mt-1 text-sm line-clamp-3 text-justify'}>{props.product.description}</p>
			<div className={'mt-4 flex items-center justify-between'}>
				<span className={"font-semibold text-sm"}>{formatCurrencyVND(props.product.price)}</span>
				<Button className={"bg-shopee cursor-pointer"}>
					Shopee <ArrowRight />
				</Button>
			</div>
		</div>
	);
};

export default ProductCard;
