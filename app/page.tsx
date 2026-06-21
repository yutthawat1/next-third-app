import money from "@/assets/images/money.png"
import Image from "next/image"
import Link from "next/link"
import Footer from "@/component/footer"
export default function Page() {
  return (
    <div className="flex flex-col item-center w-full ">
      <h1 className="text-4xl font-bold text-center mt-20 text-blue-600">
        Amarican share แชร์เงินกันเถอะ</h1>


      {/* รูป */}

      <Image className="mt-20 w-50 mx-auto"
        src={money} alt="money" />

      {/* ปุ่ม */}

      <Link href="/moneyshareinput"
        className="txet-center mx-auto mt-20 mb-20 px-6 py-3 w-50 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition duration-300">
          go to share money
      </Link>


      {/* แสดง footer */}

      <Footer />
    </div>
  )
}
