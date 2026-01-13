import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="p-10">Ini Halaman Home</div>
      <div className="relative border p-4 w-60 mb-10">
        <span className="absolute top-2 right-2 bg-red-500 text-xs text-white px-2">
          New
        </span>
        Product Name
      </div>
      <Image
        className=" max-w-xl"
        width={400}
        height={500}
        alt="image pemandangan gunung"
        src="https://plus.unsplash.com/premium_photo-1669612905191-48c67547f9a0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Zm9nfGVufDB8fDB8fHww"
      />
      <Image
        className=" max-w-xl"
        width={400}
        height={500}
        alt="image pemandangan gunung"
        //agar di load sesegera mungkin walaupun belum muncul di layar
        loading="eager"
        src="https://plus.unsplash.com/premium_photo-1669612905191-48c67547f9a0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Zm9nfGVufDB8fDB8fHww"
      />
    </main>
  );
}
