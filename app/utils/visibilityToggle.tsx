"use client";
import Image from "next/image";

export default function VisibilityToggleIcon({ reveal }: { reveal: boolean }) {
  return reveal ? (
    <Image src={"/icons/eye.svg"} height={25} width={25} alt=""></Image>
  ) : (
    <Image src={"/icons/eye-slash.svg"} height={25} width={25} alt=""></Image>
  );
}
