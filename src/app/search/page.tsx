import { Suspense } from "react";
import Search from "./components/Search";

export default function Page() {
  return (
    <Suspense fallback={<p>Loading search...</p>}>
      <Search />
    </Suspense>
  );
}
