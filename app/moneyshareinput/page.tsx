"use client"
import Image from "next/image";
import money from "@/assets/images/money.png"
import Footer from "@/component/footer";
import { useState } from "react";
import { useRouter } from "next/navigation";

 
export default function Page() {
  const router = useRouter();


  // สร้าง state สำหรับเก็บค่าเเงิน
  const [inputmoney, setInputMoney] = useState("");
  const [people, setPeople] = useState("");
  
  // สร้างฟัวชังชันเพื่อคํานวณการแชร์เงิน
  const handlerCalCulateClick = () => {
    //ตรวจสอบว่าเงินหรือคนไม่เป็นค่าว่าง
    if (!inputmoney || !people) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }
    // คำนวณการแชร์เงิน
    const moneyShare = (Number(inputmoney) / Number(people)).toFixed(2);
    // เปิดไปหน้า /moneyshareoutput และส่งค่าเงิน,จำนวนคนและการแชร์เงินไปยังหน้านี้ 
    router.push(`/moneyshareoutput?inputmoney=${inputmoney}&people=${people}&moneyShare=${moneyShare}`);
  };



  return (
    <div className="flex flex-col items-center w-full">
      {/* ส่วนชื่อเว็บ */}
      <h1 className="text-4xl font-bold text-center mt-20 text-blue-600">
        American Share แชร์เงินกันเถอะ
      </h1>
 
      {/* ส่วนชื่อหน้าเพจ */}
      <h2 className="text-2xl font-semibold text-center mt-10 text-blue-600">
        (ป้อนข้อมูลเพื่อคำนวณการแชร์เงิน)
      </h2>
 
      {/* ส่วนแสดงรูป */}
      <Image src={money} alt="Money Image" className="mt-10 w-50" />
 
      {/* ส่วนของการป้อนข้อมูล เงินกับคน  และปุ่มคำนวณ*/}
      <div className="mt-10 w-3/5 px-10 border border-gray-300 rounded-lg shadow-md py-8">
        {/* ป้อนเงิน */}
        <label className="block text-lg font-medium text-gray-700 mb-2">
          ป้อนเงิน
        </label>
        <input
          type="number"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          placeholder="จำนวนเงิน"
          value={inputmoney}
          onChange={(e) => setInputMoney(e.target.value)}
        />
 
        {/* ป้อนจำนวนคน */}
        <label className="block text-lg font-medium text-gray-700 mt-6 mb-2">
          ป้อนจำนวนคน
        </label>
        <input
          type="number"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          placeholder="จำนวนคน"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />
 
        {/* ปุ่มคำนวณ */}
        <button
          onClick={ handlerCalCulateClick }
          className="mt-6 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
        >
          คำนวณ
        </button>
      </div>
 
      {/* Footer */}
      <Footer />
    </div>
  );
}