"use client"
import Image from "next/image";
import money from "@/assets/images/money.png"
import Footer from "@/component/footer";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

// แยกส่วนที่ใช้ useSearchParams ออกมา
function MoneyShareResult() {
  // const router = useRouter();
  
  // 1. เรียกใช้งาน useSearchParams เพื่อดึงค่าจาก URL
  const searchParams = useSearchParams();

  // 2. ดึงค่าแต่ละตัวตาม key ที่ส่งมา (ถ้าไม่มีค่าให้ใส่ค่า default ไว้)
  const inputmoney = searchParams.get("inputmoney") || "0";
  const people = searchParams.get("people") || "0";
  const moneyShare = searchParams.get("moneyShare") || "0.00";
  // ฟังก์ชันจัดรูปแบบตัวเลขให้มีทศนิยม 2 ตำแหน่ง
  const formatNumber = (value: string | null) => {
    if (!value) return "0.00";
    const num = Number(value);
    return num.toFixed(2);
  };

  return (
    <div className="flex flex-col items-center w-full">
      <h1 className="text-4xl font-bold text-center mt-20 text-blue-600">
        American Share แชร์เงินกันเถอะ
      </h1>
 
      <h2 className="text-2xl font-semibold text-center mt-10 text-blue-600">
        (ผลลัพธ์การคำนวณการแชร์เงิน)
      </h2>
 
      <Image src={money} alt="Money Image" className="mt-10 w-50" />
 
      <div className="mt-10 w-3/5 px-10 border border-gray-300 rounded-lg shadow-md py-8">
        <p className="text-lg font-semibold text-center">
          จำนวนเงินที่ต้องแชร์ : {formatNumber(inputmoney)} บาท
        </p>
        <p className="text-lg font-semibold text-center">
          จำนวนคนที่ต้องแชร์ : {people || "0"} คน
        </p>
        <p className="text-lg font-semibold text-center text-blue-600">
          จำนวนเงินที่ต้องแชร์ต่อคน : {formatNumber(moneyShare)} บาท
        </p>

        <button
          onClick={() => window.location.href = "/"}
          className="mt-6 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
        >
          กลับไปหน้าแรก
        </button>
      </div>
 
      <Footer />
    </div>
  );
}

// Component หลักต้องมี Suspense
export default function Page() {
  return (
    <Suspense fallback={<div>กำลังโหลด...</div>}>
      <MoneyShareResult />
    </Suspense>
  );
}