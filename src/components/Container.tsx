
export default function Container({ children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-9/12 mx-auto">{children}</div>
  );
}