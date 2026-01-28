'use client'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import {cn} from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import {sidebarLinks} from "@/constants";
import React from "react";
import {usePathname} from "next/navigation";

const Mobilenavbar = () => {
    const pathname =usePathname();
    return (
        <section className="w-full max-w-[264px]">
            <Sheet>
                <SheetTrigger>
                    <Image src="/icons/hamburger.svg" alt="hamburger"
                    width={30} height={30}
                           className="cursor-pointer"
                    />
                </SheetTrigger>
                <SheetContent side="left" className="border-none bg-white">
                    <Link href="/"
                          className="flex cursor-pointer items-center gap-1 px-4 pt-5">
                        <Image src="/icons/logo.svg" alt="application logo"
                               width={34} height={34}

                        />
                        <h1 className="text-26 font-ibm-flex-serif font-bold text-black-1">FinTrack</h1>
                    </Link>
                    <div className="mobilenav-sheet">
                        <SheetClose asChild>
                            <nav className="flex h-full flex-col gap-2 pt-8 px-5 text-white">
                                {sidebarLinks.map((items) =>{
                                    const isActive = pathname === items.route || pathname.startsWith(`${items.route}/`);
                                    return (
                                        <SheetClose asChild key={items.route}>
                                            <Link href={items.route} key={items.label}
                                                  className={cn('mobilenav-sheet_close', {'bg-bank-gradient': isActive})}
                                            >

                                                    <Image src={items.imgURL} alt={items.label}
                                                           width={20} height={20}
                                                           className={cn({'brightness-[3] invert-0': isActive})}
                                                    />

                                                <p className={cn('text-16 font-semibold text-black-2',{'text-white': isActive})}>{items.label}</p>
                                            </Link>
                                        </SheetClose>

                                    )
                                })}
                            </nav>
                        </SheetClose>
                    </div>


                </SheetContent>
            </Sheet>
        </section>
    )
}
export default Mobilenavbar
