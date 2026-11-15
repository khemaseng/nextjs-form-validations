"use client"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
export default function SearchPage(){
    const router = useRouter();
    const pathName = usePathname();
    const searchParams = useSearchParams();
    return(
  <div> PathName: {pathName}
    <button className="border p-4 rounded" onClick={() => router.push('/')}>
     Home page
    </button>
    <button className="border p-4 rounded" onClick={() => router.forward()}>
     Next page
    </button>
    <button className="border p-4 rounded" onClick={() => router.back()}>
     Back to previous page
   </button>
   
     Search Params : {searchParams.get('category')}
  </div>
    )
  }