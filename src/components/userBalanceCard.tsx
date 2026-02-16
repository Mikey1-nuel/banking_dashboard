import Image from "next/image";

export default function UserBalanceCard() {
  return (
    <div className="flex flex-col justify-between bg-gradient-to-br from-orange-600 to-yellow-500 p-4 rounded-[20px] text-white shadow">
      <div className="flex justify-between">
        <div className="flex flex-col justify-between">
          <span className="text-[12px]">My Balance</span>
          <h2 className="text-[20px] font-semibold">$1,200,600</h2>
        </div>
        <Image
          src="/card (1).png"
          alt="mastercard-logo"
          width={45}
          height={15}
        />
      </div>

      <div className="flex justify-end">
        <h4 className="text-[14px]">•••• •••• •••• 1234</h4>
      </div>

      <div className="flex gap-x-4">
        <div>
          <span className="text-[10px]">Card Holder</span>
          <p className="text-[12px] font-medium">Mizpah Iwuoha</p>
        </div>

        <div>
          <span className="text-[10px]">Valid Thru</span>
          <p className="text-[12px] font-medium">03/26</p>
        </div>
      </div>
    </div>
  );
}
