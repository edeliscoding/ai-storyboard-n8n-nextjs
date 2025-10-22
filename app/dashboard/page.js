// "use client";
// import { useEffect, useState } from "react";

// export default function DashboardPage() {
//   const [stories, setStories] = useState([]);

//   useEffect(() => {
//     fetch("/api/stories")
//       .then(res => res.json())
//       .then(setStories);
//   }, []);

//   return (
//     <main className="p-8">
//       <h1 className="text-3xl font-bold mb-6">Your AI Stories</h1>

//       {stories.length === 0 && <p>No stories yet.</p>}

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {stories.map(story => (
//           <div key={story.id} className="p-4 rounded-lg shadow bg-white">
//             <h2 className="text-xl font-semibold">{story.title}</h2>
//             <p className="mt-2 text-gray-600">{story.content.slice(0, 150)}...</p>
//             {story.imageUrl && <img src={story.imageUrl} alt={story.title} className="mt-3 rounded-lg" />}
//             <p className="text-sm text-gray-400 mt-2">
//               {new Date(story.createdAt).toLocaleString()}
//             </p>
//           </div>
//         ))}
//       </div>
//     </main>
//   );
// }
import { auth } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import Image from "next/image";

export default async function DashboardPage() {
  const { userId } = await auth();
  console.log("Dashboard userId:", userId);

  if (!userId) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">Please log in to view your stories.</h1>
      </main>
    );
  }

  const stories = await prisma.story.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  console.log(stories)
  return (
    <main className="p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-6">Your AI Stories</h1>
    
      {stories.length === 0 ? (
        <p className="text-gray-600">No stories yet. Try generating one!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {stories.map((story) => (
            <div
              key={story.id}
              className="p-4 rounded-xl shadow-md bg-white hover:shadow-lg transition-all"
            >
              <h2 className="text-xl font-semibold mb-2">{story.title}</h2>
              <p className="text-gray-700 line-clamp-16 mb-3">{story.content}</p>

              {story.imageData && (
                <div className="relative w-full h-48">
                  <Image
                    src={story.imageData}
                    alt={story.title}
                    fill
                    className="object-cover rounded-md"
                  />
                </div>
              )}

              <p className="text-sm text-gray-400 mt-3">
                Created: {new Date(story.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
