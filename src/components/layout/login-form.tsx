import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import Link from 'next/link';

export function LoginForm({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("flex flex-col gap-6", className)}
			{...props}
		>
			<Card>
				<CardHeader>
					<CardTitle className={"font-lobster text-center text-2xl"}>
						Đăng nhập
					</CardTitle>
				</CardHeader>
				<CardContent>
					<form>
						<FieldGroup>
							<Field>
								<FieldLabel htmlFor="email">Email</FieldLabel>
								<Input
									id="email"
									type="email"
									placeholder="example@gmail.com"
									required
								/>
							</Field>
							<Field>
								<div className="flex items-center">
									<FieldLabel htmlFor="password">Mật khẩu</FieldLabel>
									<a
										href="#"
										className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
									>
										Quên mật khẩu?
									</a>
								</div>
								<Input
									id="password"
									type="password"
                  placeholder={'••••••••'}
									required
								/>
							</Field>
							<div className={'flex items-center gap-4'}>
								<Link
                  href={'/'}
									className={"cursor-pointer flex-1 border border-black/10 rounded-md h-9 flex items-center justify-center transition-all hover:bg-[#ececec] active:bg-[#cecece]"}
								>
									Trở về trang chủ
								</Link>
								<Field className={'flex-1'}>
									<Button
										type="submit"
										className={"cursor-pointer"}
									>
										Đăng nhập
									</Button>
								</Field>
							</div>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
