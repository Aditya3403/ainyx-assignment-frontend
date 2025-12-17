'use client'
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight, ChevronUp, Ellipsis, Plus, Search } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchApps } from "@/api/mockApi";
import { useAppStore } from "@/store/useAppStore";

export default function TopBar() {
  const [ishide, setIsHide] = useState(true);
  const selectedAppId = useAppStore((s) => s.selectedAppId)
  const setSelectedAppId = useAppStore((s) => s.setSelectedAppId);
  const { data: apps, isLoading, isError } = useQuery({
    queryKey: ["apps"],
    queryFn: fetchApps,
  });

  return (
    <header className="h-14 bg-transparent flex items-center px-3 gap-4">
       {isLoading && (
            <div className="absolute top-14 left-0 text-white text-sm">
                Loading apps...
            </div>
        )}

        {isError && (
            <div className="absolute top-14 left-0 text-red-500 text-sm">
                Failed to load apps
            </div>
        )}
      <div className="relative">
        <div className="bg-black w-[400px] flex justify-between gap-2 px-3 py-2 rounded-md cursor-pointer border border-white/10">
          <div className="w-[200px] flex items-center justify-around">
            <div className="w-8 h-8 rounded-sm bg-white/10" />
            <div className="w-8 h-8 rounded-sm bg-indigo-500 flex items-center justify-center text-xs font-bold">
                S
            </div>
            <span className="text-sm text-white">
                {selectedAppId}
            </span>
          </div>
          <div className="w-[150px] flex items-center justify-end">
            {ishide ? (
            <ChevronDown
            size={18}
            onClick={() => setIsHide((prev) => !prev)}
            className={`
                text-white/50 cursor-pointer
                transition-transform duration-200 ease-in-out
                ${!ishide ? "rotate-180" : "rotate-0"}
            `}
            />
            ) : (
            <ChevronUp
                size={18}
                className="text-white/50 cursor-pointer"
                onClick={() => setIsHide((prev) => !prev)}
            />
            )}
            <Ellipsis size={18} className="text-white/50"/>
          </div>
        </div>

       {/* Dropdown */}
       {ishide ? 
            <div className="hidden absolute top-14 left-0 w-[400px] bg-black border border-white/10 rounded-md p-3 shadow-xl z-[100]">
                <div className="text-md text-white mb-3">
                    Application
                </div>

                <div className="flex items-center gap-2 mb-3">
                    <div className="relative flex-1">
                    <Search
                        size={14}
                        className="absolute left-2 top-1/2 -translate-y-1/2 text-white/40"
                    />
                    <input
                        placeholder="Search..."
                        className="w-full bg-white/5 border border-white/10 text-sm pl-7 pr-2 py-2 rounded-sm outline-none text-white"
                    />
                    </div>

                    <button className="w-9 h-9 flex items-center justify-center bg-blue-600 hover:bg-blue-500 rounded-sm border border-blue-400/40">
                    <Plus size={14} />
                    </button>
                </div>

                {/* App list */}
                <div className="space-y-1">
                    {apps?.map((app) => (
                        <div
                        key={app}
                        onClick={() => setSelectedAppId(app)}
                        className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/10 text-sm text-white cursor-pointer"
                        >
                        <div className="w-8 h-8 rounded bg-indigo-500/80" />
                        <span className="flex-1 truncate">{app}</span>
                        <ChevronRight className="w-4 h-4 text-white/50" />
                        </div>
                    ))}
                </div>
            </div> 

            :

            <div className="absolute top-14 left-0 w-[400px] bg-black border border-white/10 rounded-md p-3 shadow-xl z-[100]">
                <div className="text-md text-white mb-3">
                    Application
                </div>

                <div className="flex items-center gap-2 mb-3">
                    <div className="relative flex-1">
                    <Search
                        size={14}
                        className="absolute left-2 top-1/2 -translate-y-1/2 text-white/40"
                    />
                    <input
                        placeholder="Search..."
                        className="w-full bg-white/5 border border-white/10 text-sm pl-7 pr-2 py-2 rounded-sm outline-none text-white"
                    />
                    </div>

                    <button className="w-9 h-9 flex items-center justify-center bg-blue-600 hover:bg-blue-500 rounded-sm border border-blue-400/40">
                    <Plus size={14} />
                    </button>
                </div>

                 {/* App list */}
                <div className="space-y-1">
                    {apps?.map((app) => (
                        <div
                        key={app}
                        onClick={() => setSelectedAppId(app)}
                        className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/10 text-sm text-white cursor-pointer"
                        >
                        <div className="w-8 h-8 rounded bg-indigo-500/80" />
                        <span className="flex-1 truncate">{app}</span>
                        <ChevronRight className="w-4 h-4 text-white/50" />
                        </div>
                    ))}
                </div>
            </div>
        }
        </div>
       

      <div className="flex-1" />

      <div className="flex items-center gap-2 border border-white/10 rounded-md px-2 py-1">
        <Button size="sm" variant="ghost" className="border border-white/10">
          Fit
        </Button>
        <Button size="sm" variant="ghost" className="border border-white/10">
          Settings
        </Button>
        <div className="w-7 h-7 rounded-full bg-white/20 border border-white/10 flex items-center justify-center text-xs">
          N
        </div>
      </div>
    </header>
  );
}
