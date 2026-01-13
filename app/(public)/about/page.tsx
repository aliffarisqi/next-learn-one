import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="p-10">
      Ini Halaman About
      <Image
        alt="Image View"
        src="https://plus.unsplash.com/premium_photo-1669613233557-1676c121fe73?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm9nfGVufDB8fDB8fHww"
        width={500}
        height={600}
      />
    </div>
  );
}
