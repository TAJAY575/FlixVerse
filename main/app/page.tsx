import { Button } from "@/components/ui/button";
export default function Home() {
  return (
    <div className="flex">
      <aside className=" w-55 h-screen bg-gray-900 text-white ">
          <ul >
            <li className=" border border-l-1 border-r-1 text-center m-auto p-4">
                <Button>Trending Movies & Anime</Button>
            </li>
            <li className=" border border-l-1 border-r-1 text-center m-auto p-4">
                <Button>New Releases</Button>
            </li>
            <li className=" border border-l-1 border-r-1 text-center m-auto p-4">
                <Button>Featured Amime Series</Button>
            </li>
            <li className=" border border-l-1 border-r-1 text-center m-auto p-4">
                <Button>Featured Movies</Button>
            </li>
            <link>
            <li className=" border border-l-1 border-r-1 text-center m-auto p-4">
                <Button>Continue Watching</Button>
            </li>
            </link>
            <li className=" border border-l-1 border-r-1 text-center m-auto p-4">
                <Button>Popular This Week</Button> 
            </li>
          </ul>
        </aside>
      <main className="flex-1 p-6 bg-gray-200">
        <section>
          <div className="">
             <h1 className="text-black">
                Welcome to <strong> flixverse</strong>
             </h1>
          </div>
        </section>

      </main>
    </div>
  );
}
