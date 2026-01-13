interface DetailProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetailProductPage({
  params,
}: DetailProductPageProps) {
  const { id } = await params;
  return <div className="p-10">Ini Halaman Product detail with id {id}</div>;
}
