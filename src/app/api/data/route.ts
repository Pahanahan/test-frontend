import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    const res = await fetch("https://t-core.fit-hub.pro/Test/GetTariffs");

    if (!res.ok) {
      return NextResponse.json({ error: "Not found data" }, { status: 400 });
    }

    const result = await res.json();

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Error server" }, { status: 500 });
  }
};
