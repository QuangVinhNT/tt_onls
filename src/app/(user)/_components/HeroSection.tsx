import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
const HeroSection = () => {
	return (
		<div className={"mt-8 px-4"}>
			<h1 className={"text-center text-4xl font-lobster"}>
				Sắm Thông Minh, Sống Chất Lượng
			</h1>
			<p className={"mt-2 text-center text-sm"}>
				Khám phá các deal hời được tuyển chọn, những bài đánh giá chân thực và
				nhu yếu phẩm hàng ngày giúp đơn giản hóa cuộc sống và nâng tầm thói quen
				của bạn.
			</p>
      <Field orientation={"horizontal"} className={"mt-4 md:max-w-100 md:mx-auto"}>
        <Input type={"search"} placeholder={"Tìm kiếm sản phẩm..."} className={"text-sm"}/>
        <Button className={"cursor-pointer"}>Tìm kiếm</Button>
      </Field>
		</div>
	);
};

export default HeroSection;
